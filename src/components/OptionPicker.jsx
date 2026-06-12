export default function OptionPicker({ mealSlot, onSelect, onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="picker-modal" onClick={(e) => e.stopPropagation()}>
        <div className="picker-header">
          <h2>{mealSlot.title} — {mealSlot.time}</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>
        <div className="picker-options">
          {mealSlot.options.map((opt) => (
            <button key={opt.id} className="picker-option" onClick={() => onSelect(opt)}>
              <strong>{opt.name}</strong>
              <ul className="picker-ingredients">
                {opt.ingredients.map((ing, i) => (
                  <li key={i}>{ing.amount} — {ing.name}</li>
                ))}
              </ul>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
