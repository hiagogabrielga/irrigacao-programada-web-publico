"use client";
import React, { useState, useEffect, useRef } from "react";
import ModalConfig from "@/components/ModalConfig";
import styles from "./page.module.css";
import Sectionambiente from "@/components/SectionAmbiente";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function HomePage({ filterAmbienteId = null }) {
  const [items, setItems] = useState([]);
  const [controllers, setControllers] = useState([]);
  const [grupos, setGrupos] = useState([]);

  const [wsStatus, setWsStatus] = useState(false);
  const [jwtToken, setJwtToken] = useState(null);
  const wsRef = useRef(null);

  const [logText, setLogText] = useState("");
  const [showLog, setShowLog] = useState(false);
  const [userId, setUserId] = useState("");
  const [reconnect, setReconnect] = useState(true);
  const reconnectTimerRef = useRef(null);

  const [selectedId, setSelectedId] = useState(null);
  const [tempoSeg, setTempoSeg] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [modalId, setModalId] = useState(null);

  const [ambientes, setAmbientes] = useState([]);
  const [loadingAmbientes, setLoadingAmbientes] = useState(false);
  const [erroAmbientes, setErroAmbientes] = useState(null);

  // filtro final aplicado: pode vir do prop ou query string
  const [appliedFilter, setAppliedFilter] = useState(() =>
    filterAmbienteId ? String(filterAmbienteId) : null
  );

  // ===== Helpers de logging =====
  const log = (msg) => {
    const time = new Date().toLocaleTimeString();
    const line = `[${time}] ${msg}
`;
    setLogText((prev) => (prev + line).split("//").slice(-800).join(""));
  };

  // ===== Helper: agrupar controllers por IdAmbiente =====
  function groupControllersByAmbiente(ctrls = [], ambs = []) {
    const ambMap = new Map(ambs.map((a) => [String(a.Id), a.Nome]));
    const groups = new Map();

    ctrls.forEach((c) => {
      const idAmb = String(c.IdAmbiente ?? c.Id_Ambiente ?? c.IdAmbiente ?? "");
      const key = idAmb || "__no_ambiente__";
      if (!groups.has(key)) {
        groups.set(key, {
          idAmbiente: key,
          nome:
            ambMap.get(key) ||
            (c.lista && c.lista[0] && c.lista[0].Nome) ||
            (key === "__no_ambiente__" ? "Sem ambiente" : `Ambiente ${key}`),
          items: [],
        });
      }
      groups.get(key).items.push(c);
    });

    // garantir ordem previsível: ambientes primeiro, depois sem ambiente
    const ordered = Array.from(groups.values()).sort((a, b) => {
      if (a.idAmbiente === "__no_ambiente__") return 1;
      if (b.idAmbiente === "__no_ambiente__") return -1;
      return a.nome.localeCompare(b.nome);
    });

    return ordered;
  }

  // ===== Funções de fetch =====
  async function fetchAmbientes() {
    setLoadingAmbientes(true);
    setErroAmbientes(null);
    try {
      const headers = { "Content-Type": "application/json" };
      if (jwtToken) headers["Authorization"] = `Bearer ${jwtToken}`;

      const res = await fetch(`${API_URL}/ambiente/user`, {
        method: "GET",
        credentials: "include",
        headers,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          data?.message || data?.error || "Falha ao buscar ambientes."
        );
      }

      const json = await res.json().catch(() => []);
      const lista = Array.isArray(json) ? json : json?.payload ?? [];
      setAmbientes(lista);
      return lista;
    } catch (err) {
      setErroAmbientes(err?.message || "Erro ao carregar ambientes.");
      log("⚠️ Erro ao buscar ambientes: " + (err?.message ?? err));
      return [];
    } finally {
      setLoadingAmbientes(false);
    }
  }

  async function fetchControllers() {
    try {
      const headers = { "Content-Type": "application/json" };
      if (jwtToken) headers["Authorization"] = `Bearer ${jwtToken}`;

      const res = await fetch(`${API_URL}/controlador/user`, {
        method: "GET",
        credentials: "include",
        headers,
      });

      const json = await res.json().catch(() => null);
      const ok = json?.success ?? Array.isArray(json);
      const payload =
        json?.data ?? json?.payload ?? (Array.isArray(json) ? json : null);

      if (!ok || !payload) {
        log(
          "⚠️ Falha ao carregar controladores (verifique CORS/autenticação)."
        );
        return;
      }

      // Normaliza: esperamos que cada controlador tenha pelo menos Id e IdAmbiente
      const list = payload.map((c) => ({
        Id: c.Id,
        IdAmbiente:
          c.IdAmbiente ?? c.Id_Ambiente ?? c.IdAmbiente ?? c.IdAmbiente ?? null,
        Nome: c.Nome ?? "",
        Ativo: !!c.Ativo,
        TipoAtivacao: c.TipoAtivacao ?? 0,
        ValorAtivacao: c.ValorAtivacao ?? 0,
        Status: c.IsEnabled ?? c.Status ?? false,
        Umidade: typeof c.Umidade !== "undefined" ? c.Umidade : undefined,
        Aberto: !!c.Aberto,
        agendamentos: c.agendamentos ?? c.Programacoes ?? [],
        lista: c.lista ?? null,
      }));

      setControllers(list);
      setItems(list);

      // garantir que temos nomes de ambientes para agrupar apropriadamente
      const ambs = await fetchAmbientes();
      const grouped = groupControllersByAmbiente(list, ambs);
      setGrupos(grouped);

      log(
        `📋 ${list.length} controladores carregados e agrupados em ${grouped.length} ambientes.`
      );
      if (!selectedId && list.length) setSelectedId(list[0].Id);
    } catch (e) {
      log("⚠️ Erro ao carregar controladores: " + (e?.message ?? e));
    }
  }

  // ===== WebSocket (mantive sua implementação, levemente compactada) =====
  const wsConnect = () => {
    const wsUrl = API_URL.replace(/^http/i, "ws") + "/";
    try {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setWsStatus(true);
        log("✅ WebSocket conectado.");
        if (userId) {
          try {
            ws.send(JSON.stringify({ type: "auth", userId }));
            log(`🔐 WS auth enviada para userId=${userId}`);
          } catch (err) {
            log("⚠️ Erro ao enviar auth via WS: " + (err?.message ?? err));
          }
        }
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);

          if (msg.type == "status") {
            const data = msg.payload;
            setControllers((prev) => {
              const next = prev.map((c) =>
                c.Id === data.Id ? { ...c, Ativo: data.Status } : c
              );
              setItems(next);
              const grouped = groupControllersByAmbiente(next, ambientes);
              setGrupos(grouped);
              return next;
            });
            return;
          }

          if (msg.type === "device_data") {
            const data = msg.payload;
            setControllers((prev) => {
              const next = prev.map((c) =>
                c.Id === data.Id
                  ? {
                      ...c,
                      Status: !!data.IsEnabled,
                      Aberto: !!data.IsOpen,
                      Umidade:
                        typeof data.LastMoisturePercent !== "undefined"
                          ? data.LastMoisturePercent
                          : c.Umidade,
                      Ativo: true,
                    }
                  : c
              );
              setItems(next);
              const grouped = groupControllersByAmbiente(next, ambientes);
              setGrupos(grouped);
              return next;
            });
            log(`📦 Atualização de ${data.Id}`);
            return;
          }

          log(`ℹ️ WS: ${event.data}`);
        } catch (e) {
          log("⚠️ Erro ao processar WS: " + e.message);
        }
      };

      ws.onclose = () => {
        setWsStatus(false);
        log("🔴 WebSocket desconectado.");
        if (reconnect) {
          const backoff = 2000;
          reconnectTimerRef.current = setTimeout(wsConnect, backoff);
          log("↻ Tentando reconectar em 2s...");
        }
      };

      ws.onerror = (err) => {
        log("⚠️ Erro WebSocket (veja console).");
      };
    } catch (err) {
      log("⚠️ Falha ao criar WebSocket: " + (err?.message ?? err));
    }
  };

  const connectWS = () => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;
    wsConnect();
  };

  const disconnectWS = () => {
    if (reconnectTimerRef.current) {
      clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
    }
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {}
      wsRef.current = null;
    }
    setWsStatus(false);
    log("🛑 WS manualmente desconectado.");
  };

  // comandos WS
  function sendOpenCommand(id = null, segundos = null) {
    const targetId = id ?? selectedId;
    if (!targetId) return log("⚠️ Selecione um controlador.");
    const secs =
      typeof segundos === "number" ? segundos : Number(tempoSeg) || 5;
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN)
      return log("❌ WS não conectado.");
    try {
      wsRef.current.send(
        JSON.stringify({
          type: "command",
          payload: { Id: targetId, action: "abrir", tempo: secs },
        })
      );
      log(`🚀 Enviado 'abrir' para ${targetId} (${secs}s).`);
    } catch (err) {
      log("⚠️ Erro ao enviar comando abrir: " + (err?.message ?? err));
    }
  }

  function sendCloseCommand(id = null) {
    const targetId = id ?? selectedId;
    if (!targetId) return log("⚠️ Selecione um controlador.");
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN)
      return log("❌ WS não conectado.");
    try {
      wsRef.current.send(
        JSON.stringify({
          type: "command",
          payload: { Id: targetId, action: "fechar" },
        })
      );
      log(`🛑 Enviado 'fechar' para ${targetId}.`);
    } catch (err) {
      log("⚠️ Erro ao enviar comando fechar: " + (err?.message ?? err));
    }
  }

  function sendToggleStatusCommand(id = null) {
    const targetId = id ?? selectedId;
    if (!targetId) return log("⚠️ Selecione um controlador.");
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN)
      return log("❌ WS não conectado.");
    try {
      wsRef.current.send(
        JSON.stringify({
          type: "command",
          payload: { Id: targetId, action: "toggle_status" },
        })
      );
      log(`🔁 Enviado comando 'toggle_status' para ${targetId}.`);
    } catch (err) {
      log("⚠️ Erro ao enviar toggle_status: " + (err?.message ?? err));
    }
  }

  // ===== Ações dos cards =====
  const openModal = (id) => {
    setModalId(id);
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
    setModalId(null);
  };
  const handleAtivar = (id) => {
    setItems((prev) =>
      prev.map((it) => (it.Id === id ? { ...it, ativo: !it.ativo } : it))
    );
    setControllers((prev) =>
      prev.map((it) => (it.Id === id ? { ...it, Ativo: !it.Ativo } : it))
    );
    const grouped = groupControllersByAmbiente(controllers, ambientes);
    setGrupos(grouped);
  };

  // ===== Efeitos =====
  useEffect(() => {
    // Se não veio prop, tenta ler query param `ambienteId` da URL
    if (!filterAmbienteId) {
      try {
        const params = new URLSearchParams(window.location.search);
        const q = params.get("ambienteId");
        if (q) setAppliedFilter(String(q));
      } catch (e) {
        // ignore
      }
    } else {
      setAppliedFilter(String(filterAmbienteId));
    }

    fetchControllers();
    connectWS();
    return () => {
      disconnectWS();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const findController = (id) =>
    controllers.find((c) => String(c.Id) === String(id));

  // decide quais grupos mostrar aplicando filtro
  const visibleGrupos = React.useMemo(() => {
    if (!appliedFilter) return grupos;
    // buscar grupo com idAmbiente igual ao filtro
    const filtered = grupos.filter(
      (g) => String(g.idAmbiente) === String(appliedFilter)
    );
    // se não encontrou por id, tentar comparar pelo nome também (caso usuário forneça nome)
    if (filtered.length) return filtered;
    return grupos.filter((g) =>
      String(g.nome).toLowerCase().includes(String(appliedFilter).toLowerCase())
    );
  }, [grupos, appliedFilter]);

  // ===== Render =====
  return (
    <main className={styles.container}>
      {/* se estiver carregando ambientes, pode exibir um aviso */}
      {loadingAmbientes && <div>Carregando ambientes...</div>}
      {erroAmbientes && <div className={styles.error}>{erroAmbientes}</div>}
      {/* para cada grupo de ambiente visível */}
      <div className={styles.containerAmbientes}>
        {console.log('items', items)}
        <Sectionambiente
          items={items}
          onAmbientes={ambientes}
          openModal={openModal}
          handleAtivar={handleAtivar}
          sendToggleStatusCommand={sendToggleStatusCommand}
          sendCloseCommand={sendCloseCommand}
          sendOpenCommand={sendOpenCommand}
        />
      </div>
      {/* Log */}
      {showLog && (
        <pre className={styles.log} aria-label="Console de eventos">
          {logText}
        </pre>
      )}
      {/* Modal */}
      {showModal && (
        <ModalConfig
          id={modalId}
          onClose={closeModal}
          controller={findController(modalId)}
          onOpenCommand={sendOpenCommand}
          onCloseCommand={sendCloseCommand}
          onToggleStatus={sendToggleStatusCommand}
        />
      )}
    </main>
  );
}
