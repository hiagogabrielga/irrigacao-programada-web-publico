"use client";
import React, { useState, useEffect, useRef } from "react";
import ToggleInput from "../ToggleInput";
import HumiditySlider from "../Slider";
import styles from "./modalConfig.module.css";
import { CircleX } from "lucide-react";
import CardProgramacao from "../CardProgramacao";
import CardSensor from "../CardSensor";

export default function ModalConfig({
  id,
  onClose,
  controller,
  onOpenCommand,
  onCloseCommand,
  onToggleStatus,
}) {
  const [umidadeLimite, setUmidadeLimite] = useState(65);
  const [isAberto, setIsAberto] = useState(false);
  const [timeInput, setTimeInput] = useState();

  useEffect(() => {
    // inicializa valores a partir do controller, se existir
    if (controller) {
      if (typeof controller.UmidadeLimite !== "undefined")
        setUmidadeLimite(controller.UmidadeLimite);
      if (typeof controller.Aberto !== "undefined")
        setIsAberto(controller.Aberto);
    }
  }, [controller]);

  if (!controller) {
    return (
      <div className={styles.modal}>
        <div className={styles.overlay} onClick={onClose}></div>
        <div className={styles.formulario}>
          <button className={styles.closeModal} onClick={onClose}>
            <CircleX size={50} />
          </button>
          <h2 className={styles.tituloModal}>Carregando...</h2>
        </div>
      </div>
    );
  }

  const agendamentos = controller.agendamentos ?? [];
  const sensores = controller.sensores ?? [];

  return (
    <div className={styles.modal}>
      <div className={styles.overlay} onClick={onClose}></div>
      <form className={styles.formulario} onSubmit={(e) => e.preventDefault()}>
        <button className={styles.closeModal} onClick={onClose}>
          <CircleX size={50} />
        </button>
        <h2 className={styles.tituloModal}>
          Editar controlador — {controller.Nome || controller.Nome}
        </h2>

        <div className={styles.containerCard}>
          <label className={styles.nomeControlador}>
            <span className={styles.spanInput}>Nome do controlador</span>
            <input
              className={styles.input}
              type="text"
              defaultValue={controller.Nome}
              placeholder="Nome do controlador"
            />
          </label>
        </div>

        <div className={styles.containerCard} style={{ position: "relative" }}>
          <h3 className={styles.title}>Ligar Manualmente</h3>
          <div className={styles.controladorStatus}>
            <h3 className={styles.title}>Status do controlador:</h3>
            <h4>{controller.Status ? "Ativo" : "Inativo"}</h4>
            <ToggleInput
              onAtivar={() => onToggleStatus && onToggleStatus(id)}
              ativo={controller.Status}
              conectado={true}
            />
          </div>
          <div className={styles.containerControleManual}>
            <div className={styles.controleManual}>
              <label style={{ display: "flex", flexDirection: "column", width: '100%' }}>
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
            </div>{" "}
          </div>
        </div>

        <div className={styles.containerCard}>
          <h3 className={styles.title}>Sensores</h3>
          <div style={{ maxWidth: 640 }}>
            <HumiditySlider
              value={umidadeLimite}
              onChange={setUmidadeLimite}
              min={0}
              max={100}
              step={1}
              label="Limite de Umidade"
              help="Ativar quando a umidade estiver abaixo deste valor"
            />
          </div>
          <div>
            {sensores.map((sensor, index) => (
              <div key={index}>
                <CardSensor index={index} data={sensor} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.containerCard}>
          <h3 className={styles.title}>Programações</h3>
          <div>
            {agendamentos.length ? (
              agendamentos.map((agendamento, index) => (
                <div key={index}>
                  <CardProgramacao index={index} data={agendamento} />
                </div>
              ))
            ) : (
              <p>Nenhuma programação encontrada.</p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
