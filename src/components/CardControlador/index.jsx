"use client";
import React, { useState, useEffect, useRef } from "react";
import { Ellipsis, Settings, Gauge, Calendar } from "lucide-react";
import { TbDroplet, TbDropletX, TbDropletOff } from "react-icons/tb";
import ToggleInput from "../ToggleInput";
import styles from "./cardControlador.module.css";

export default function CardControlador({
  id,
  nome,
  ativo,
  conectado,
  isAberto,
  fusoHorario,
  umidadeAtual,
  ultimaAtivacao,
  programasAtivos,
  onConfigurar,
  onDesliga, // legacy
  onDesligar, // common spelling
  onToggleStatus,
  onCloseCommand,
  onOpenCommand,
}) {
  // aceitabilidade para ambos os nomes de prop
  const handleClose = onDesliga ?? onDesligar ?? (() => {});

  const [periodoUltimaAtivacao, setPeriodoUltimaAtivacao] = useState("");

  // flags de animação quando um campo muda
  const [flashHumidity, setFlashHumidity] = useState(false);
  const [flashStatus, setFlashStatus] = useState(false); // ativo mudou
  const [flashConnection, setFlashConnection] = useState(false); // conectado mudou

  // refs para detectar mudanças anteriores
  const prevHumidityRef = useRef(umidadeAtual);
  const prevAtivoRef = useRef(ativo);
  const prevConectadoRef = useRef(conectado);

  // refs para timeouts (para limpar)
  const humTimeoutRef = useRef(null);
  const statusTimeoutRef = useRef(null);
  const connTimeoutRef = useRef(null);

  const [showMenu, setShowMenu] = useState(false);
  const [timeInput, setTimeInput] = useState("");

  // formata período
  function formatarPeriodo(msDiff) {
    if (msDiff == null || isNaN(msDiff)) return "";
    const segundos = Math.floor(msDiff / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);
    const dias = Math.floor(horas / 24);

    if (dias > 0) return `há ${dias} dia${dias > 1 ? "s" : ""}`;
    if (horas > 0) return `há ${horas} hora${horas > 1 ? "s" : ""}`;
    if (minutos > 0) return `há ${minutos} minuto${minutos > 1 ? "s" : ""}`;
    return `há ${segundos} segundo${segundos > 1 ? "s" : ""}`;
  }

  function toDateInTimezone(dateString, timeZone) {
    try {
      if (!dateString) return null;
      if (timeZone) {
        const localString = new Date(dateString).toLocaleString("en-US", {
          timeZone,
        });
        return new Date(localString);
      }
      return new Date(dateString);
    } catch {
      try {
        return new Date(dateString);
      } catch {
        return null;
      }
    }
  }

  // atualiza periodo da última ativação a cada segundo
  useEffect(() => {
    if (!ultimaAtivacao) {
      setPeriodoUltimaAtivacao("");
      return;
    }

    function atualizar() {
      const dataAtivacao = toDateInTimezone(ultimaAtivacao, fusoHorario);
      const agora = toDateInTimezone(new Date().toISOString(), fusoHorario);
      if (
        !dataAtivacao ||
        !agora ||
        isNaN(dataAtivacao.getTime()) ||
        isNaN(agora.getTime())
      ) {
        setPeriodoUltimaAtivacao("");
        return;
      }
      const diff = agora - dataAtivacao;
      setPeriodoUltimaAtivacao(formatarPeriodo(diff));
    }

    atualizar();
    const interval = setInterval(atualizar, 1000);
    return () => clearInterval(interval);
  }, [ultimaAtivacao, fusoHorario]);

  // detecta mudanças nos props e dispara animações simples
  useEffect(() => {
    const prevHum = prevHumidityRef.current;

    if (prevHum !== undefined && prevHum !== umidadeAtual) {
      // limpa timeout anterior se houver
      if (humTimeoutRef.current) clearTimeout(humTimeoutRef.current);
      setFlashHumidity(true);
      humTimeoutRef.current = setTimeout(() => {
        setFlashHumidity(false);
        humTimeoutRef.current = null;
      }, 700);
    }

    // sempre atualiza o prev para o valor atual (corrige bug)
    prevHumidityRef.current = umidadeAtual;

    return () => {
      if (humTimeoutRef.current) {
        clearTimeout(humTimeoutRef.current);
        humTimeoutRef.current = null;
      }
    };
  }, [umidadeAtual]);

  useEffect(() => {
    const prev = prevAtivoRef.current;

    if (prev !== undefined && prev !== ativo) {
      if (statusTimeoutRef.current) clearTimeout(statusTimeoutRef.current);
      setFlashStatus(true);
      statusTimeoutRef.current = setTimeout(() => {
        setFlashStatus(false);
        statusTimeoutRef.current = null;
      }, 700);
    }

    // sempre atualiza o prev
    prevAtivoRef.current = ativo;

    return () => {
      if (statusTimeoutRef.current) {
        clearTimeout(statusTimeoutRef.current);
        statusTimeoutRef.current = null;
      }
    };
  }, [ativo]);

  useEffect(() => {
    const prev = prevConectadoRef.current;

    if (prev !== undefined && prev !== conectado) {
      if (connTimeoutRef.current) clearTimeout(connTimeoutRef.current);
      setFlashConnection(true);
      connTimeoutRef.current = setTimeout(() => {
        setFlashConnection(false);
        connTimeoutRef.current = null;
      }, 700);
    }

    // sempre atualiza o prev
    prevConectadoRef.current = conectado;

    return () => {
      if (connTimeoutRef.current) {
        clearTimeout(connTimeoutRef.current);
        connTimeoutRef.current = null;
      }
    };
  }, [conectado]);

  // limpa qualquer timeout em unmount (safety)
  useEffect(() => {
    return () => {
      if (humTimeoutRef.current) clearTimeout(humTimeoutRef.current);
      if (statusTimeoutRef.current) clearTimeout(statusTimeoutRef.current);
      if (connTimeoutRef.current) clearTimeout(connTimeoutRef.current);
    };
  }, []);

  // estilos inline para as animações (não precisa mexer no seu CSS)
  const cardAnimStyle = {
    transition:
      "transform 250ms ease, box-shadow 250ms ease, background-color 300ms ease",
    transform: flashStatus || flashConnection ? "scale(1.02)" : "scale(1)",
    boxShadow:
      flashStatus || flashConnection
        ? "0 8px 20px rgba(0,0,0,0.25)"
        : "0 4px 8px rgba(0,0,0,0.08)",
  };

  const humidityStyle = {
    display: "inline-block",
    transition:
      "background-color 350ms ease, color 350ms ease, transform 200ms ease",
    padding: "2px 6px",
    borderRadius: 6,
    transform: flashHumidity ? "translateY(-3px)" : "translateY(0)",
    backgroundColor: flashHumidity ? "rgba(255,255,255,0.12)" : "transparent",
  };

  const statusIconBg =
    ativo && conectado ? "#1bb83d" : conectado ? "red" : "#ccc";

  return (
    <div
      className={styles.card}
      style={{
        backgroundColor:
          ativo && conectado ? "#1bb83d" : conectado ? "red" : "#ccc",
        ...cardAnimStyle,
      }}
    >
      <div className={styles.continerCard}>
        <div className={styles.cabecalho}>
          <div className={styles.iconNomeAndAtivo}>
            <div
              className={styles.containerIcon}
              style={{
                backgroundColor: statusIconBg,
                transition: "background-color 300ms ease, transform 200ms ease",
                transform:
                  flashStatus || flashConnection ? "scale(1.06)" : "scale(1)",
              }}
            >
              {ativo && conectado ? (
                <TbDroplet
                  color={
                    ativo && conectado ? "white" : conectado ? "white" : "black"
                  }
                  style={{ fontSize: "30px" }}
                />
              ) : conectado ? (
                <TbDropletX
                  color={
                    ativo && conectado ? "white" : conectado ? "white" : "black"
                  }
                  style={{ fontSize: "30px" }}
                />
              ) : (
                <TbDropletOff
                  color={
                    ativo && conectado ? "white" : conectado ? "white" : "black"
                  }
                  style={{ fontSize: "30px" }}
                />
              )}
            </div>
            <div className={styles.continerNomeAndAtivo}>
              <h3 className={styles.title}>{nome}</h3>
              <h4 className={styles.ativo}>
                {ativo && conectado
                  ? "Ativo"
                  : conectado
                  ? "Inativo"
                  : "Desconectado"}
              </h4>
            </div>
          </div>

          <div className={styles.componetsCabecalho}>
            <ToggleInput
              onAtivar={onToggleStatus}
              ativo={ativo}
              conectado={conectado}
            />
            <button
              className={`${styles.menu} ${
                !conectado ? styles.desabilitado : ""
              }`}
              disabled={!conectado}
              onClick={() => setShowMenu(!showMenu)}
            >
              <Ellipsis />
            </button>
            {showMenu && (
              <div className={styles.menuModal}>
                <label
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                  }}
                >
                  <h3 style={{fontWeight: 'bolder', marginBottom: '15px'}}>Ligar manualmente</h3>
                  <span className={styles.spanSubInput}>Tempo (segundos)</span>
                  <div className={styles.containerInputButton}>
                    <input
                      disabled={isAberto}
                      className={styles.subInput}
                      type="number"
                      min={0}
                      max={10}
                      value={timeInput == 0 ? "" : timeInput}
                      onChange={(e) => setTimeInput(Number(e.target.value))}
                      placeholder="Ex: 30"
                    />{" "}
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        type="button"
                        className={
                          isAberto ? styles.btnDesligar : styles.btnAtivar
                        }
                        //disabled={!wsConnected}
                        onClick={() => {
                          {
                            if (timeInput > 1000) {
                              alert(
                                "O tempo de ativação pode ser de até 1000 segundos"
                              );
                              return;
                            } else {
                              isAberto
                                ? onCloseCommand && onCloseCommand(id)
                                : onOpenCommand && onOpenCommand(id, timeInput);
                            }
                          }
                        }}
                      >
                        {isAberto ? "Desligar" : "Ligar"}
                      </button>
                    </div>
                  </div>
                </label>
              </div>
            )}
          </div>
        </div>

        <ul className={styles.lista}>
          <li className={styles.itemLista}>
            <p className={styles.textItem}>
              <Gauge />{" "}
              <span style={humidityStyle}>
                Umidade atual: {umidadeAtual ?? "--"}%
              </span>
            </p>
          </li>
          {programasAtivos >= 1 && (
            <li className={styles.itemLista}>
              <p className={styles.textItem}>
                <Calendar />
                Última ativação {periodoUltimaAtivacao || "--"}
              </p>
            </li>
          )}

          <li className={styles.itemLista}>
            <p className={styles.textItem}>
              <Calendar /> {programasAtivos ? programasAtivos : ""}{" "}
              {programasAtivos > 1
                ? "programações ativas"
                : programasAtivos < 1
                ? "Nenhuma programação ativa"
                : "Programação ativa"}
            </p>
          </li>
        </ul>

        <button
          onClick={() => onConfigurar && onConfigurar()}
          className={`${styles.butonConfig} ${
            ativo && conectado
              ? styles.butonConfigAtivo
              : !conectado
              ? styles.butonConfigNConec
              : styles.butonConfigNAtivo
          } ${!conectado ? styles.desabilitadoConfig : ""}`}
        >
          <Settings className={styles.iconConfig} /> Configurar
        </button>
      </div>
    </div>
  );
}
