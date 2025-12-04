"use client";
import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { Droplet, LogOut } from "lucide-react";
import styles from "./heade.module.css";
export default function Header() {
  const [nome, setNome] = useState("");

  useEffect(() => {
    const cookie = Cookies.get("melitech_user");
    if (!cookie) return; // não faz nada se o cookie não existir

    try {
      const dados = JSON.parse(cookie);
      setNome(dados.Nome || dados.nome || ""); // tenta ambas as formas
    } catch (err) {
      console.error("Erro ao ler cookie melitech_user:", err);
    }
  }, []); // <- executa apenas uma vez

  return (
    <div className={styles.container}>
      <div
        style={{
          display: "flex",
          alignItems: "cente",
          justifyContent: "center",
        }}
      >
        <div className={styles.icon}>
          <Droplet />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "cente",
            justifyContent: "center",
            flexDirection: "column",
            marginLeft: "10px",
          }}
        >
          <h3 className={styles.titulo}>Sistema de Irrigação</h3>
          <h4 className={styles.subTitulo}>
            Controle inteligente de aspersores
          </h4>
        </div>
      </div>
    </div>
  );
}
