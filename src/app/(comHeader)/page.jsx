"use client";
import React, { useState } from "react";
import CardControlador from "@/components/CardControlador";
import ModalConfig from "@/components/ModalConfig";
import initialDatas from "../../data.js";

export default function Home() {
  // 1) Controle local dos itens para poder alternar 'ativo' por card
  const [items, setItems] = useState(initialDatas);

  // 2) Controle do Modal e do item selecionado
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const openModal = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedId(null);
  };

  // Alterna o campo 'ativo' apenas do item clicado
  const handleAtivar = (id) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, ativo: !it.ativo } : it))
    );
  };

  return (
    <main style={{ padding: 24 }}>
      <h2>Hello</h2>

      {/* 3) map correto: (item, index). IMPORTANTE: retornar o JSX! */}
      {items.map((item) => {
        const umidadeAtual =
          item?.sensores?.find((s) => s.tipo === 1)?.umidadeAtual ?? "--";
        const fusoHorario = item?.agendamentos?.[0]?.fusoHorario ?? "--";
        const ultimaAtivacao = item?.agendamentos?.length
          ? item.agendamentos
              .filter((a) => a.ultimaExecucao) // ignora itens sem data
              .sort(
                (a, b) =>
                  new Date(b.ultimaExecucao) - new Date(a.ultimaExecucao)
              )[0].ultimaExecucao // ordena desc
          : "--";
        const programasAtivos =
          item?.agendamentos?.filter((a) => a?.ativo)?.length ?? 0;

        return (
          <CardControlador
            key={item.id}
            id={item.id}
            nome={item.nome}
            ativo={item.ativo}
            conectado={item.conectado}
            umidadeAtual={umidadeAtual}
            fusoHorario={fusoHorario}
            ultimaAtivacao={ultimaAtivacao}
            programasAtivos={programasAtivos}
            onConfigurar={() => openModal(item.id)}
            onAtivar={() => handleAtivar(item.id)}
          />
        );
      })}

      {/* 4) Modal usa o id selecionado (selectedId) e não a variável 'key' */}
      {showModal && <ModalConfig id={selectedId} onClose={closeModal} />}
    </main>
  );
}
