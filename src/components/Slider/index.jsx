"use client";
import { useMemo } from "react";
import styles from "./humiditySlider.module.css";

export default function HumiditySlider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label = "Limite de Umidade",
  help = "Ativar quando a umidade estiver abaixo deste valor",
  disabled = false,
  id = "humidity-slider",
}) {
  const pct = useMemo(() => {
    const rng = max - min;
    if (rng <= 0) return 0;
    return Math.round(((value - min) / rng) * 100);
  }, [value, min, max]);

  // trilha com preenchimento até o valor atual
  const trackStyle = {
    background: `linear-gradient(to right, var(--slider-fill) ${pct}%, var(--slider-bg) ${pct}%)`,
  };

  return (
    <div className={styles.wrapper}>
      <label htmlFor={id} className={styles.label}>
        {label}: <strong>{value}%</strong>
      </label>

      <input
        id={id}
        type="range"
        className={styles.slider}
        style={trackStyle}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange?.(Number(e.target.value))}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-label={label}
        disabled={disabled}
      />

      {help && (
        <p className={styles.help} id={`${id}-help`}>
          {help}
        </p>
      )}
    </div>
  );
}
