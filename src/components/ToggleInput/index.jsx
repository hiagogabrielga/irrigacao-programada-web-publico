import React from "react";
import "./styles.css";

export default function ToggleInput({ onAtivar, ativo, conectado }) {
  const isActive = ativo && conectado;
  const isDisabled = !conectado;

  return (
    <div>
      <label className="switch">
        <input
          type="checkbox"
          onClick={onAtivar}
          defaultChecked={isActive}
          disabled={isDisabled}
        />
        <span
          className={`slider ${isActive ? "on" : "off"} ${
            isDisabled ? "disabled" : ""
          }`}
        ></span>
      </label>
    </div>
  );
}
