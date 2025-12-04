"use client";
import React, { useState, useEffect } from "react";
import CardControlador from "@/components/CardControlador";
import ToggleInput from "../ToggleInput";
import styles from "./sectionAmbiente.module.css";
export default function Sectionambiente({
  items,
  onAmbientes,
  openModal,
  handleAtivar,
  sendToggleStatusCommand,
  sendCloseCommand,
  sendOpenCommand,
}) {
  const controladoresSemAmbiente = items.filter(
    (item) => item.IdAmbiente === null
  );
  return (
    <div>
      {onAmbientes.map((g) => {
        const totalControladores = items.filter(
          (item) => item.IdAmbiente === g.Id
        ).length;
        if (totalControladores == 0) {
          return;
        } else {
          return (
            <section key={g.Id} className={styles.ambienteSection}>
              <div className={styles.tituloToggle}>
                <h2 className={styles.ambienteTitle}>
                  {g.Nome} ({totalControladores})
                </h2>
                {/*<div>
                <h2>Ambiente {}</h2>
                  <ToggleInput ativo={false} conectado={true} />
                </div>*/}
              </div>

              <div className={styles.grid}>
                {items.map((item) => {
                  console.log(item.IdAmbiente);
                  if (item.IdAmbiente == g.Id) {
                    const umidadeAtual =
                      item?.Umidade ??
                      (item?.sensores &&
                        item.sensores.find((s) => s.tipo === 1)
                          ?.umidadeAtual) ??
                      "--";
                    const fusoHorario =
                      item?.agendamentos?.[0]?.fusoHorario ?? "--";
                    const ultimaAtivacao = item?.agendamentos?.length
                      ? item.agendamentos
                          .filter((a) => a.ultimaExecucao)
                          .sort(
                            (a, b) =>
                              new Date(b.ultimaExecucao) -
                              new Date(a.ultimaExecucao)
                          )[0]?.ultimaExecucao
                      : "--";
                    const programasAtivos =
                      item?.agendamentos?.filter((a) => a?.ativo)?.length ?? 0;
                    return (
                      <CardControlador
                        key={item.Id}
                        id={item.Id}
                        nome={item.Nome}
                        ativo={item.Status}
                        conectado={item.Ativo ? item.Ativo : false}
                        isAberto={item.Aberto}
                        umidadeAtual={umidadeAtual}
                        fusoHorario={fusoHorario}
                        ultimaAtivacao={ultimaAtivacao}
                        programasAtivos={programasAtivos}
                        onConfigurar={() => openModal(item.Id)}
                        onAtivar={() => handleAtivar(item.Id)}
                        onToggleStatus={() => sendToggleStatusCommand(item.Id)}
                        onCloseCommand={sendCloseCommand}
                        onOpenCommand={sendOpenCommand}
                      />
                    );
                  }
                })}
              </div>
            </section>
          );
        }
      })}

      {controladoresSemAmbiente.map(() => {
        const totalControladoresSemAmbiente = items.filter(
          (item) => item.IdAmbiente === null
        ).length;
        if (totalControladoresSemAmbiente == 0) {
          return;
        } else {
          return (
            <section key={"todos"} className={styles.ambienteSection}>
              <div className={styles.tituloToggle}>
                <h2 className={styles.ambienteTitle}>
                  Sem ambiente ({totalControladoresSemAmbiente})
                </h2>
                {/*<div>
                <h2>Ambiente {}</h2>
                  <ToggleInput ativo={false} conectado={true} />
                </div>*/}
              </div>

              <div className={styles.grid}>
                {items.map((item) => {
                  if (item.IdAmbiente === null) {
                    const umidadeAtual =
                      item?.Umidade ??
                      (item?.sensores &&
                        item.sensores.find((s) => s.tipo === 1)
                          ?.umidadeAtual) ??
                      "--";
                    const fusoHorario =
                      item?.agendamentos?.[0]?.fusoHorario ?? "--";
                    const ultimaAtivacao = item?.agendamentos?.length
                      ? item.agendamentos
                          .filter((a) => a.ultimaExecucao)
                          .sort(
                            (a, b) =>
                              new Date(b.ultimaExecucao) -
                              new Date(a.ultimaExecucao)
                          )[0]?.ultimaExecucao
                      : "--";
                    const programasAtivos =
                      item?.agendamentos?.filter((a) => a?.ativo)?.length ?? 0;
                    return (
                      <CardControlador
                        key={item.Id}
                        id={item.Id}
                        nome={item.Nome}
                        ativo={item.Status}
                        conectado={item.Ativo ? item.Ativo : false}
                        isAberto={item.Aberto}
                        umidadeAtual={umidadeAtual}
                        fusoHorario={fusoHorario}
                        ultimaAtivacao={ultimaAtivacao}
                        programasAtivos={programasAtivos}
                        onConfigurar={() => openModal(item.Id)}
                        onAtivar={() => handleAtivar(item.Id)}
                        onToggleStatus={() => sendToggleStatusCommand(item.Id)}
                        onCloseCommand={sendCloseCommand}
                        onOpenCommand={sendOpenCommand}
                      />
                    );
                  }
                })}
              </div>
            </section>
          );
        }
      })}
    </div>
  );
}
