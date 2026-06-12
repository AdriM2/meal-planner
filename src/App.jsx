import { useState, useEffect } from "react";
import WeeklyGrid from "./components/WeeklyGrid";
import ShoppingList from "./components/ShoppingList";
import EquivalenciasModal from "./components/EquivalenciasModal";
import "./App.css";

const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

function emptyWeek() {
  return Array.from({ length: 7 }, () => ({}));
}

function App() {
  const [weekPlan, setWeekPlan] = useState(() => {
    try {
      const saved = localStorage.getItem("weekPlan");
      return saved ? JSON.parse(saved) : emptyWeek();
    } catch {
      return emptyWeek();
    }
  });
  const [selectedDay, setSelectedDay] = useState(null);
  const [showEquivalencias, setShowEquivalencias] = useState(false);

  useEffect(() => {
    localStorage.setItem("weekPlan", JSON.stringify(weekPlan));
  }, [weekPlan]);

  const handleUpdate = (dayIndex, mealTitle, option, sourceData) => {
    setWeekPlan((prev) => {
      const copy = prev.map((day) => ({ ...day }));
      if (option === "__clear__") {
        copy[dayIndex] = {};
      } else if (option === "__copy__") {
        copy[dayIndex] = { ...sourceData };
      } else {
        copy[dayIndex] = { ...copy[dayIndex], [mealTitle]: option };
      }
      return copy;
    });
  };

  const handleSelectDay = (idx) => {
    setSelectedDay((prev) => (prev === idx ? null : idx));
  };

  const resetWeek = () => {
    setWeekPlan(emptyWeek());
    setSelectedDay(null);
  };

  const filledDays = weekPlan.filter((d) => Object.keys(d).length > 0).length;

  return (
    <div className="app">
      <WeeklyGrid
        weekPlan={weekPlan}
        onUpdate={handleUpdate}
        onSelectDay={handleSelectDay}
        selectedDay={selectedDay}
      />
      <ShoppingList weekPlan={weekPlan} selectedDay={selectedDay} />
      <div className="bottom-bar">
        <button className="btn-equivalencias" onClick={() => setShowEquivalencias(true)}>
          📖 Tabla de Equivalentes
        </button>
        {filledDays > 0 && (
          <button className="btn-reset" onClick={resetWeek}>
            Reiniciar semana
          </button>
        )}
      </div>
      {showEquivalencias && (
        <EquivalenciasModal onClose={() => setShowEquivalencias(false)} />
      )}
    </div>
  );
}

export default App;
