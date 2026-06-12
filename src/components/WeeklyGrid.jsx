import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import menuData from "../data/menuData";
import OptionPicker from "./OptionPicker";
import { getOptionColor } from "../utils/optionColors";

const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

const mealIcons = {
  "Batido de proteína": "🥤",
  "Desayuno": "🍳",
  "Colación": "🥗",
  "Comida": "🍽️",
  "Colación opcional": "🌙",
  "Cena": "🌜",
};

function downloadCanvas(canvas, filename) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function WeeklyGrid({ weekPlan, onUpdate, onSelectDay, selectedDay }) {
  const [picker, setPicker] = useState(null);
  const [copiedDay, setCopiedDay] = useState(null);
  const gridRef = useRef(null);

  const openPicker = (dayIndex, mealSlot) => {
    if (mealSlot.singleOption) return;
    setPicker({ dayIndex, mealSlot });
  };

  const handleSelect = (option) => {
    if (!picker) return;
    onUpdate(picker.dayIndex, picker.mealSlot.title, option);
    setPicker(null);
  };

  const clearDay = (dayIndex) => {
    onUpdate(dayIndex, null, "__clear__");
  };

  const copyDay = (dayIndex) => {
    setCopiedDay(dayIndex);
  };

  const pasteDay = (targetIndex) => {
    if (copiedDay === null) return;
    const source = weekPlan[copiedDay];
    if (!source || Object.keys(source).length === 0) return;
    onUpdate(targetIndex, null, "__copy__", source);
    setCopiedDay(null);
  };

  const exportImage = async () => {
    if (!gridRef.current) return;
    const canvas = await html2canvas(gridRef.current, {
      backgroundColor: "#ffffff",
      scale: 2,
    });
    downloadCanvas(canvas, "plan-semanal.png");
  };

  const hasSelections = weekPlan.some((d) => Object.keys(d).length > 0);

  return (
    <div className="weekly-section">
      <div className="section-header">
        <div>
          <h1>Plan de Alimentación Semanal</h1>
          <p className="subtitle">Toca una celda para elegir cada comida</p>
        </div>
        <button className="btn-export" onClick={exportImage}>
          📷 Exportar como imagen
        </button>
      </div>

      <div className="grid-wrapper" ref={gridRef}>
        <table className="weekly-grid">
          <thead>
            <tr>
              <th className="corner-cell"></th>
              {DAYS.map((d, i) => (
                <th key={d} className="day-header">
                  <span className="day-header-title">{d}</span>
                  <div className="day-actions">
                    {hasSelections && weekPlan[i] && Object.keys(weekPlan[i]).length > 0 && (
                      <button className="btn-day-action" onClick={() => copyDay(i)} title="Copiar día">
                        📋
                      </button>
                    )}
                    {copiedDay !== null && copiedDay !== i && (
                      <button className="btn-day-action paste" onClick={() => pasteDay(i)} title="Pegar aquí">
                        📌
                      </button>
                    )}
                    {Object.keys(weekPlan[i] || {}).length > 0 && (
                      <button className="btn-day-action clear" onClick={() => clearDay(i)} title="Limpiar día">
                        ✕
                      </button>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {menuData.map((slot) => (
              <tr key={slot.time}>
                <td className="meal-label">
                  <span className="meal-icon">{mealIcons[slot.title] || "•"}</span>
                  <span className="meal-name">{slot.title}</span>
                  <span className="meal-time-sm">{slot.time}</span>
                </td>
                {DAYS.map((_, dayIdx) => {
                  const sel = weekPlan[dayIdx]?.[slot.title];
                  const color = sel ? getOptionColor(sel.name) : null;
                  return (
                    <td
                      key={dayIdx}
                      className={`meal-cell ${slot.singleOption ? "fixed" : ""} ${sel ? "filled" : "empty"}`}
                      onClick={() => openPicker(dayIdx, slot)}
                      style={color ? { background: color.bg, borderBottom: `3px solid ${color.border}` } : {}}
                    >
                      {slot.singleOption ? (
                        <span className="cell-option">{slot.options[0].name}</span>
                      ) : sel ? (
                        <span className="cell-option" style={{ color: color.text }}>{sel.name}</span>
                      ) : (
                        <span className="cell-placeholder">+</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {copiedDay !== null && (
        <div className="paste-hint">
          📋 Día copiado: {DAYS[copiedDay]} — toca el 📌 en otro día para pegar
          <button className="btn-cancel-paste" onClick={() => setCopiedDay(null)}>Cancelar</button>
        </div>
      )}

      <div className="day-selector">
        <span>Ver lista de compras:</span>
        <button className={`day-chip ${selectedDay === null ? "active" : ""}`} onClick={() => onSelectDay(null)}>Todo</button>
        {DAYS.map((d, i) => (
          <button key={d} className={`day-chip ${selectedDay === i ? "active" : ""}`} onClick={() => onSelectDay(i)}>{d}</button>
        ))}
      </div>

      {picker && (
        <OptionPicker
          mealSlot={picker.mealSlot}
          onSelect={handleSelect}
          onClose={() => setPicker(null)}
        />
      )}
    </div>
  );
}
