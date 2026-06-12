import equivalencias from "../data/equivalenciasData";

const groupIndex = (cat) => equivalencias.findIndex((g) => g.category === cat);
const allGroups = () => equivalencias.map((_, i) => i);

const map = {
  // ── Frutas ──
  "Manzana": groupIndex("Frutas"),
  "Naranja": groupIndex("Frutas"),
  "Papaya": groupIndex("Frutas"),
  "Piña": groupIndex("Frutas"),
  "Mango": groupIndex("Frutas"),
  "Fresas": groupIndex("Frutas"),
  "Plátano": groupIndex("Frutas"),
  "Guayaba": groupIndex("Frutas"),
  "Pepino": groupIndex("Verduras"),
  "Espinacas": groupIndex("Verduras"),
  "Jitomate": groupIndex("Verduras"),
  "Cebolla": groupIndex("Verduras"),
  "Zanahoria": groupIndex("Verduras"),
  "Lechuga": groupIndex("Verduras"),
  "Nopales": groupIndex("Verduras"),
  "Apio": groupIndex("Verduras"),
  "Calabacita": groupIndex("Verduras"),
  "Chayote": groupIndex("Verduras"),
  "Pimiento morrón": groupIndex("Verduras"),
  "Jícama": groupIndex("Verduras"),
  "Chile serrano": groupIndex("Verduras"),
  "Cilantro": groupIndex("Verduras"),

  // ── Cereales sin grasa ──
  "Tortillas de maíz": groupIndex("Cereales sin grasa"),
  "Arroz": groupIndex("Cereales sin grasa"),
  "Avena": groupIndex("Cereales sin grasa"),
  "Pan integral": groupIndex("Cereales sin grasa"),
  "Pan tostado": groupIndex("Cereales sin grasa"),
  "Cereal (Corn Flakes/Fitness/Special K)": groupIndex("Cereales sin grasa"),
  "Galletas de arroz": groupIndex("Cereales sin grasa"),
  "Tostadas horneadas": groupIndex("Cereales sin grasa"),

  // ── Leguminosas ──
  "Frijoles de la olla": groupIndex("Leguminosas"),

  // ── Leche ──
  "Leche Lala 100": groupIndex("Leche"),
  "Yogurt griego": groupIndex("Leche"),

  // ── Aceites y grasas ──
  "Aguacate": groupIndex("Aceites y grasas"),
  "Aceite": groupIndex("Aceites y grasas"),
  "Aceite de oliva": groupIndex("Aceites y grasas"),
  "Mayonesa": groupIndex("Aceites y grasas"),

  // ── Aceites y grasas con proteína ──
  "Chía": groupIndex("Aceites y grasas con proteína"),
  "Almendras": groupIndex("Aceites y grasas con proteína"),
  "Crema de cacahuate": groupIndex("Aceites y grasas con proteína"),

  // ── Alimentos de origen animal (varios subgrupos) ──
  "Pechuga de pollo": [0, 1, 2, 3].map((i) => groupIndex("Alimentos de origen animal") + i),
  "Jamón de pavo": [0, 1, 2, 3].map((i) => groupIndex("Alimentos de origen animal") + i),
  "Atún en agua (lata)": [0, 1, 2, 3].map((i) => groupIndex("Alimentos de origen animal") + i),
  "Bistec de res": [0, 1, 2, 3].map((i) => groupIndex("Alimentos de origen animal") + i),
  "Pollo (pieza entera)": [0, 1, 2, 3].map((i) => groupIndex("Alimentos de origen animal") + i),
  "Filete de pescado": [0, 1, 2, 3].map((i) => groupIndex("Alimentos de origen animal") + i),
  "Huevos": groupIndex("Alimentos de origen animal") + 2,
  "Queso Oaxaca light o panela": groupIndex("Alimentos de origen animal") + 3,
  "Queso panela": groupIndex("Alimentos de origen animal") + 1,

  // ── Azúcares sin grasa ──
  "Gelatina light": groupIndex("Azúcares sin grasa"),
};

export function findEquivGroup(ingredientName) {
  const key = Object.keys(map).find(
    (k) => ingredientName.toLowerCase().includes(k.toLowerCase())
  );
  if (!key) return null;
  const idx = map[key];
  if (Array.isArray(idx)) return idx.map((i) => equivalencias[i]).filter(Boolean);
  const group = equivalencias[idx];
  return group ? [group] : null;
}
