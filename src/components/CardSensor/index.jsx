"use client";
import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import styles from "./cardSensor.module.css";

export default function CardSensor({ index, data }) {


  return (
    <div id={index} className={styles.CardSensor}>
      <div className={styles.ContainerSensor}>
        <div className={styles.cabecalho}>
          <div className={styles.nomeAtvio}>
            <h4 className={styles.nome}>Sensor {index + 1}</h4>
            <h5>Tipo: {data.nome}</h5>
            <h5>Modelo: {data.modelo}</h5>
          </div>
          <div className={styles.componetsCabecalho}>
            <button className={styles.trash}>
              <Trash2 />
            </button>
          </div>
        </div>

      </div>{" "}
    </div>
  );
}
