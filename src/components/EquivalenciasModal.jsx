import { useState } from "react";
import equivalencias from "../data/equivalenciasData";

export default function EquivalenciasModal({ onClose }) {
  const [search, setSearch] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setSelectedFood(null);
  };

  const handleSelectFood = (food, groupIdx) => {
    const group = equivalencias[groupIdx];
    setSelectedFood({ ...food, category: group.category, subcategory: group.subcategory, groupIdx });
    setSearch(food.name);
  };

  const categories = [...new Set(equivalencias.map((e) => e.category))];

  const filtered = equivalencias.filter((group) => {
    if (!search.trim() || selectedFood) return true;
    if (activeCategory && group.category !== activeCategory) return false;
    return group.items.some((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  let displayedGroups;
  if (selectedFood) {
    displayedGroups = [equivalencias[selectedFood.groupIdx]];
  } else {
    displayedGroups = filtered;
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="picker-modal equivalencias-modal" onClick={(e) => e.stopPropagation()}>
        <div className="picker-header">
          <h2>📖 Tabla de Equivalentes SMAE</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>

        <div className="equiv-search">
          <input
            type="text"
            placeholder="Buscar un alimento para ver sus equivalentes…"
            value={search}
            onChange={handleSearch}
            autoFocus
          />
        </div>

        {!selectedFood && (
          <div className="equiv-categories">
            <button
              className={`equiv-cat-chip ${!search.trim() ? "active" : ""}`}
              onClick={() => { setSearch(""); setSelectedFood(null); }}
            >
              Todas
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`equiv-cat-chip ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="equiv-results">
          {selectedFood ? (
            <div className="equiv-selected-view">
              <div className="equiv-selected-header">
                <span className="equiv-selected-icon">✓</span>
                <div>
                  <strong>{selectedFood.name}</strong>
                  <span className="equiv-selected-amount">{selectedFood.amount}</span>
                </div>
                <span className="equiv-selected-cat">{selectedFood.category}</span>
              </div>
              <p className="equiv-pick-one">
                Está en la categoría <strong>{selectedFood.category}</strong>.
                Puedes sustituirla por <strong>UNA</strong> de estas opciones (1 porción):
              </p>
              <p className="equiv-macro">{selectedFood.subcategory}</p>
              <div className="equiv-list">
                {displayedGroups[0].items.map((item, ii) => (
                  <div
                    key={ii}
                    className={`equiv-row ${item.name === selectedFood.name ? "selected" : ""}`}
                    onClick={() => handleSelectFood(item, selectedFood.groupIdx)}
                  >
                    <span className="equiv-bullet">{item.name === selectedFood.name ? "●" : "○"}</span>
                    <span className="equiv-food">{item.name}</span>
                    <span className="equiv-amount">{item.amount}</span>
                  </div>
                ))}
              </div>
              <button className="equiv-back" onClick={() => { setSelectedFood(null); setSearch(""); }}>
                ← Ver todas las categorías
              </button>
            </div>
          ) : (
            <>
              {search.trim() && !selectedFood && (
                <p className="equiv-hint">
                  Haz clic en un alimento para ver sus equivalentes
                </p>
              )}
              {displayedGroups.map((group, gi) => {
                const matchTerm = search.toLowerCase().trim();
                return (
                  <div key={gi} className="equiv-group">
                    <div className="equiv-group-header">
                      <h3 className="equiv-group-title">{group.category}</h3>
                      <span className="equiv-badge">
                        1 porción = {group.subcategory}
                      </span>
                    </div>
                    <p className="equiv-pick-one">
                      Elige <strong>UNA</strong> de las siguientes opciones:
                    </p>
                    <div className="equiv-list">
                      {group.items.map((item, ii) => {
                        const highlight = matchTerm && item.name.toLowerCase().includes(matchTerm);
                        return (
                          <div
                            key={ii}
                            className={`equiv-row ${highlight ? "highlight" : ""}`}
                            onClick={() => handleSelectFood(item, gi)}
                          >
                            <span className="equiv-bullet">○</span>
                            <span className="equiv-food">
                              {highlight ? (
                                <mark className="equiv-mark">{item.name}</mark>
                              ) : item.name}
                            </span>
                            <span className="equiv-amount">{item.amount}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              {search.trim() && !displayedGroups.length && (
                <p className="empty-msg">Sin resultados para "{search}"</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
