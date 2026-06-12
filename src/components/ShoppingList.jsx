import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import { aggregateIngredients } from "../utils/aggregateIngredients";
import { findEquivGroup } from "../utils/ingredientEquivMap";

const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

function downloadCanvas(canvas, filename) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function getDayIngredients(weekPlan, dayIndex) {
  const opts = [];
  const day = weekPlan[dayIndex];
  if (day) {
    for (const opt of Object.values(day)) {
      if (opt) opts.push(opt);
    }
  }
  return aggregateIngredients(opts);
}

function IngredientRow({ name, amount, checked, onToggle, onSwap }) {
  const [expanded, setExpanded] = useState(false);
  const groups = findEquivGroup(name);
  const hasEquiv = groups && groups.length > 0;

  return (
    <li className="ingredient-row">
      <div className={`ingredient-item ${checked ? "checked" : ""}`} onClick={onToggle}>
        <span className="check-box">{checked ? "✓" : ""}</span>
        <span className="ingredient-name">{name}</span>
        <span className="ingredient-amount">{amount}</span>
        {hasEquiv && (
          <button
            className="btn-equiv"
            onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
            title="Ver equivalentes"
          >
            {expanded ? "▲" : "🔄"}
          </button>
        )}
      </div>
      {expanded && hasEquiv && (
        <div className="equiv-inline">
          {groups.map((group, gi) => (
            <div key={gi}>
              <div className="equiv-inline-header">{group.category}</div>
              <div className="equiv-inline-list">
                {group.items.map((item, ii) => (
                  <button
                    key={ii}
                    className={`equiv-inline-item ${item.name === name ? "current" : ""}`}
                    onClick={(e) => { e.stopPropagation(); onSwap(name, item.name, item.amount); setExpanded(false); }}
                  >
                    <span className="equiv-inline-name">{item.name}</span>
                    <span className="equiv-inline-amount">{item.amount}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </li>
  );
}

export default function ShoppingList({ weekPlan, selectedDay }) {
  const [checked, setChecked] = useState({});
  const [swapped, setSwapped] = useState({});
  const listRef = useRef(null);

  const dayLabel = selectedDay === null ? "Semanal" : DAYS[selectedDay];

  const hasData = selectedDay === null
    ? DAYS.some((_, i) => getDayIngredients(weekPlan, i).length > 0)
    : getDayIngredients(weekPlan, selectedDay).length > 0;

  const applySwaps = (ings) =>
    ings.map((ing) => ({
      ...ing,
      _original: ing.name,
      name: swapped[ing.name]?.name || ing.name,
      amounts: [swapped[ing.name]?.amount || ing.amounts[0]],
    }));

  const handleSwap = (oldName, newName, newAmount) => {
    setSwapped((prev) => ({ ...prev, [oldName]: { name: newName, amount: newAmount } }));
  };

  const toggle = (name) => {
    setChecked((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const exportImage = async () => {
    if (!listRef.current) return;
    const canvas = await html2canvas(listRef.current, {
      backgroundColor: "#ffffff",
      scale: 2,
    });
    downloadCanvas(canvas, `lista-compras-${dayLabel.toLowerCase()}.png`);
  };

  if (!hasData) {
    return (
      <div className="shopping-list">
        <h2>Lista de Compras</h2>
        <p className="empty-msg">Selecciona opciones en el calendario para generar tu lista.</p>
      </div>
    );
  }

  const allKeys = {};
  const daysData = DAYS.map((_, i) => {
    const ings = getDayIngredients(weekPlan, i);
    ings.forEach((ing) => { allKeys[ing.name] = true; });
    return ings;
  });

  const allIngredientNames = Object.keys(allKeys).sort((a, b) => a.localeCompare(b, "es"));

  const allChecked = allIngredientNames.length > 0 && allIngredientNames.every((n) => checked[n]);
  const toggleAll = () => {
    const next = {};
    for (const n of allIngredientNames) next[n] = !allChecked;
    setChecked(next);
  };

  const renderIngredients = (ings) =>
    applySwaps(ings).map((ing) => (
      <IngredientRow
        key={ing._original}
        name={ing.name}
        amount={ing.amounts[0]}
        checked={checked[ing._original]}
        onToggle={() => toggle(ing._original)}
        onSwap={handleSwap}
      />
    ));

  return (
    <div className="shopping-list" ref={listRef}>
      <div className="shopping-header">
        <h2>Lista de Compras {selectedDay !== null ? `— ${dayLabel}` : ""}</h2>
        <div className="shopping-actions">
          <button className="btn-export" onClick={exportImage}>
            📷 Exportar como imagen
          </button>
          <button className="btn-toggle-all" onClick={toggleAll}>
            {allChecked ? "Deseleccionar todo" : "Seleccionar todo"}
          </button>
        </div>
      </div>

      {selectedDay === null ? (
        <div className="day-grouped-list">
          {DAYS.map((day, i) => {
            const ings = daysData[i];
            if (!ings.length) return null;
            return (
              <div key={day} className="day-group">
                <h3 className="day-group-title">
                  <span className="day-group-badge">{day}</span>
                  <span className="day-group-count">{ings.length} ingredientes</span>
                </h3>
                <ul className="ingredient-list">
                  {renderIngredients(ings)}
                </ul>
              </div>
            );
          })}
        </div>
      ) : (
        <ul className="ingredient-list">
          {renderIngredients(daysData[selectedDay])}
        </ul>
      )}
    </div>
  );
}
