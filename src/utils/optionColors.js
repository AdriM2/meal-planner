const palette = [
  { bg: "#e8f5e9", border: "#a5d6a7", text: "#2e7d32" },
  { bg: "#fff3e0", border: "#ffcc80", text: "#e65100" },
  { bg: "#e3f2fd", border: "#90caf9", text: "#1565c0" },
  { bg: "#fce4ec", border: "#f48fb1", text: "#c62828" },
  { bg: "#f3e5f5", border: "#ce93d8", text: "#6a1b9a" },
  { bg: "#e0f7fa", border: "#80deea", text: "#00695c" },
  { bg: "#fff8e1", border: "#ffe082", text: "#f57f17" },
  { bg: "#efebe9", border: "#bcaaa4", text: "#4e342e" },
  { bg: "#f1f8e9", border: "#aed581", text: "#558b2f" },
  { bg: "#fbe9e7", border: "#ffab91", text: "#bf360c" },
  { bg: "#e8eaf6", border: "#9fa8da", text: "#283593" },
  { bg: "#e0f2f1", border: "#80cbc4", text: "#004d40" },
  { bg: "#fce4ec", border: "#f48fb1", text: "#880e4f" },
  { bg: "#eff6e0", border: "#b0d690", text: "#33691e" },
  { bg: "#fef9e7", border: "#f9e07f", text: "#7d6608" },
  { bg: "#eaecee", border: "#aeb6bf", text: "#2c3e50" },
];

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h) + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function getOptionColor(optionName) {
  const idx = hash(optionName) % palette.length;
  return palette[idx];
}
