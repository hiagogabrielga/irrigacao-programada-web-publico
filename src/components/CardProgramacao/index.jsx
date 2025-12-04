"use client";
import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import styles from "./cardProgramacao.module.css";
import ToggleInput from "../ToggleInput";

export default function CardProgramacao({ index, data }) {
  const [ativo, onAtivar] = useState(data.Ativo);
  const [duracaoAtivacao, setDuracaoAtivacao] = useState(data.DuracaoAtivacao);

  // Normaliza para HH:mm caso venha "HH:mm:ss"
  const normalizarHora = (h) => (typeof h === "string" ? h.slice(0, 5) : "");
  const [horaAtivacao, setHoraAtivacao] = useState(
    normalizarHora(data.HoraAtivacao)
  );

  // Iniciar como false para evitar undefined
  const [domAtivo, setDomAtivo] = useState(false);
  const [segAtivo, setSegAtivo] = useState(false);
  const [terAtivo, setTerAtivo] = useState(false);
  const [quaAtivo, setQuaAtivo] = useState(false);
  const [quiAtivo, setQuiAtivo] = useState(false);
  const [sexAtivo, setSexAtivo] = useState(false);
  const [sabAtivo, setSabAtivo] = useState(false);

  function aplicarDiasAtivos(valor = 0) {
    setDomAtivo((valor & 1) !== 0);
    setSegAtivo((valor & 2) !== 0);
    setTerAtivo((valor & 4) !== 0);
    setQuaAtivo((valor & 8) !== 0);
    setQuiAtivo((valor & 16) !== 0);
    setSexAtivo((valor & 32) !== 0);
    setSabAtivo((valor & 64) !== 0);
  }

  useEffect(() => {
    aplicarDiasAtivos(data?.DiasAtivacao);
    setHoraAtivacao(normalizarHora(data?.HoraAtivacao));
  }, [data?.DiasAtivacao, data?.HoraAtivacao]);

  return (
    <div id={index} className={styles.CardProgramacao} style={{ backgroundColor: ativo ? "#1bb83d" : "red"}}>
      <div className={styles.ContainerProgramacao}>
        <div className={styles.cabecalho}>
          <div className={styles.nomeAtvio}>
            <h4 className={styles.nome}>Programação {index + 1}</h4>
            <h5 className={styles.ativo}>{ativo ? "Ativo" : "Inativo"}</h5>
          </div>
          <div className={styles.componetsCabecalho}>
            <ToggleInput
              onAtivar={() => onAtivar((prev) => !prev)}
              ativo={ativo}
              conectado={true}
            />
            <button className={styles.trash}>
              <Trash2 />
            </button>
          </div>
        </div>

        <div className={styles.horaAtivacao}>
          <label>Horário</label>
          <input
            type="time"
            value={horaAtivacao}
            onChange={(e) => setHoraAtivacao(e.target.value)} // controlado
          />
        </div>

        <div className={styles.semana}>
          <label>Dias da Semana</label>
          <div className={styles.dias}>
            <label
              className={styles.switch}
              style={{
                backgroundColor:
                  domAtivo && ativo
                    ? "#1bb83d"
                    : ativo == false && domAtivo
                    ? "red"
                    : "white",
              }}
            >
              <input
                type="checkbox"
                checked={domAtivo}
                onChange={() => setDomAtivo((v) => !v)}
              />
              <span
                className={styles.slider}
                style={{ color: domAtivo ? "white" : "" }}
              >
                Dom
              </span>
            </label>

            <label
              className={styles.switch}
              style={{
                backgroundColor:
                  segAtivo && ativo
                    ? "#1bb83d"
                    : ativo == false && segAtivo
                    ? "red"
                    : "white",
              }}
            >
              <input
                type="checkbox"
                checked={segAtivo}
                onChange={() => setSegAtivo((v) => !v)}
              />
              <span
                className={styles.slider}
                style={{ color: segAtivo ? "white" : "" }}
              >
                Seg
              </span>
            </label>

            <label
              className={styles.switch}
              style={{
                backgroundColor:
                  terAtivo && ativo
                    ? "#1bb83d"
                    : ativo == false && terAtivo
                    ? "red"
                    : "white",
              }}
            >
              <input
                type="checkbox"
                checked={terAtivo}
                onChange={() => setTerAtivo((v) => !v)}
              />
              <span
                className={styles.slider}
                style={{ color: terAtivo ? "white" : "" }}
              >
                Ter
              </span>
            </label>

            <label
              className={styles.switch}
              style={{
                backgroundColor:
                  quaAtivo && ativo
                    ? "#1bb83d"
                    : ativo == false && quaAtivo
                    ? "red"
                    : "white",
              }}
            >
              <input
                type="checkbox"
                checked={quaAtivo}
                onChange={() => setQuaAtivo((v) => !v)}
              />
              <span
                className={styles.slider}
                style={{ color: quaAtivo ? "white" : "" }}
              >
                Qua
              </span>
            </label>

            <label
              className={styles.switch}
              style={{
                backgroundColor:
                  quiAtivo && ativo
                    ? "#1bb83d"
                    : ativo == false && quiAtivo
                    ? "red"
                    : "white",
              }}
            >
              <input
                type="checkbox"
                checked={quiAtivo}
                onChange={() => setQuiAtivo((v) => !v)}
              />
              <span
                className={styles.slider}
                style={{ color: quiAtivo ? "white" : "" }}
              >
                Qui
              </span>
            </label>

            <label
              className={styles.switch}
              style={{
                backgroundColor:
                  sexAtivo && ativo
                    ? "#1bb83d"
                    : ativo == false && sexAtivo
                    ? "red"
                    : "white",
              }}
            >
              <input
                type="checkbox"
                checked={sexAtivo}
                onChange={() => setSexAtivo((v) => !v)}
              />
              <span
                className={styles.slider}
                style={{ color: sexAtivo ? "white" : "" }}
              >
                Sex
              </span>
            </label>

            <label
              className={styles.switch}
              style={{
                backgroundColor:
                  sabAtivo && ativo
                    ? "#1bb83d"
                    : ativo == false && sabAtivo
                    ? "red"
                    : "white",
              }}
            >
              <input
                type="checkbox"
                checked={sabAtivo}
                onChange={() => setSabAtivo((v) => !v)}
              />
              <span
                className={styles.slider}
                style={{ color: sabAtivo ? "white" : "" }}
              >
                Sáb
              </span>
            </label>
          </div>
        </div>
      </div>{" "}
    </div>
  );
}
