function normalizeName(name) {
  const lower = name.toLowerCase().trim();
  if (lower.includes("leche lala")) return "Leche Lala 100";
  if (lower.includes("tortilla") && lower.includes("maíz")) return "Tortillas de maíz";
  if (lower === "aguacate" || lower.includes("aguacate")) return "Aguacate";
  if (lower === "jitomate") return "Jitomate";
  if (lower === "cebolla") return "Cebolla";
  if (lower === "espinacas" || lower.includes("espinaca")) return "Espinacas";
  if (lower === "pepino") return "Pepino";
  if (lower === "piña") return "Piña";
  if (lower === "nopal" || lower === "nopales" || lower.includes("nopal")) return "Nopales";
  if (lower === "apio") return "Apio";
  if (lower.includes("aceite") && !lower.includes("oliva")) return "Aceite";
  if (lower.includes("aceite de oliva")) return "Aceite de oliva";
  if (lower.includes("gelatina")) return "Gelatina light";
  if (lower === "huevos" || lower === "huevo") return "Huevos";
  if (lower === "zanahoria" || lower.includes("zanahoria")) return "Zanahoria";
  if (lower.includes("galleta") && lower.includes("arroz")) return "Galletas de arroz";
  if (lower.includes("crema de cacahuate")) return "Crema de cacahuate";
  if (lower.includes("queso oaxaca") || (lower.includes("queso") && lower.includes("panela") && !lower.includes("40 g"))) return "Queso Oaxaca light o panela";
  if (lower.includes("queso panela") && !lower.includes("oaxaca")) return "Queso panela";
  if (lower === "lechuga") return "Lechuga";
  if (lower === "naranja" || lower === "naranjas") return "Naranja";
  if (lower === "manzana") return "Manzana";
  if (lower === "guayaba" || lower === "guayabas") return "Guayaba";
  if (lower === "papaya") return "Papaya";
  if (lower.includes("pollo (pieza") || (lower.includes("pollo") && !lower.includes("pechuga") && !lower.includes("caldo"))) return "Pollo (pieza entera)";
  if (lower.includes("pechuga de pollo")) return "Pechuga de pollo";
  if (lower.includes("bistec") || lower.includes("de res")) return "Bistec de res";
  if (lower.includes("tilapia") || lower.includes("pescado") || lower.includes("filete")) return "Filete de pescado";
  if (lower.includes("atún") || lower.includes("atun")) return "Atún en agua (lata)";
  if (lower.includes("arroz")) return "Arroz";
  if (lower.includes("frijol")) return "Frijoles de la olla";
  if (lower.includes("jícama") || lower.includes("jicama")) return "Jícama";
  if (lower.includes("chía") || lower.includes("chia")) return "Chía";
  if (lower.includes("almendra")) return "Almendras";
  if (lower.includes("yogurt") || lower.includes("yogur") || lower.includes("chobani")) return "Yogurt griego";
  if (lower.includes("fresa")) return "Fresas";
  if (lower.includes("mango")) return "Mango";
  if (lower.includes("avena")) return "Avena";
  if (lower.includes("plátano") || lower.includes("platano") || lower.includes("banana")) return "Plátano";
  if (lower.includes("cereal") && (lower.includes("corn") || lower.includes("special") || lower.includes("fitness") || lower.includes("cheerios"))) return "Cereal (Corn Flakes/Fitness/Special K)";
  if (lower.includes("pan bimbo") || lower.includes("pan integral")) return "Pan integral";
  if (lower.includes("pan tostado")) return "Pan tostado";
  if (lower.includes("tostada") && !lower.includes("pan")) return "Tostadas horneadas";
  if (lower.includes("jamón") || lower.includes("jamon")) return "Jamón de pavo";
  if (lower.includes("mayonesa")) return "Mayonesa";
  if (lower.includes("pimiento") || lower.includes("morrón")) return "Pimiento morrón";
  if (lower.includes("chayote")) return "Chayote";
  if (lower.includes("calabacita")) return "Calabacita";
  if (lower.includes("chile serrano")) return "Chile serrano";
  if (lower.includes("cilantro")) return "Cilantro";
  if (lower.includes("barra stila") || lower.includes("quaker chocolate")) return "Barra Stila Fit Quaker chocolate";
  if (lower.includes("ajo en polvo")) return "Ajo en polvo";
  if (lower.includes("sal")) return "Sal";
  if (lower.includes("pimienta")) return "Pimienta";
  if (lower.includes("verduras para caldo") || lower.includes("verduras") || lower.includes("calabaza")) return "Verduras para caldo";
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function aggregateIngredients(selectedOptions) {
  const map = {};
  for (const opt of selectedOptions) {
    if (!opt || !opt.ingredients) continue;
    for (const ing of opt.ingredients) {
      const key = normalizeName(ing.name);
      if (!map[key]) {
        map[key] = { name: key, amounts: [] };
      }
      map[key].amounts.push(ing.amount);
    }
  }
  return Object.values(map).sort((a, b) => a.name.localeCompare(b.name, "es"));
}
