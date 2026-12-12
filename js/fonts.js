const fonts = [
  { name: "Inter", type: "Без засечек" },
  { name: "Montserrat", type: "Без засечек" },
  { name: "Roboto", type: "Без засечек" },
  { name: "Rubik", type: "Без засечек" },
  { name: "Raleway", type: "Без засечек" },
  { name: "Oswald", type: "Плакатный" },
  { name: "Playfair Display", type: "С засечками" },
  { name: "Lora", type: "С засечками" },
  { name: "PT Serif", type: "С засечками" }
];
fonts.push(
  { name: "Unbounded", type: "sans-serif" },
  { name: "Onest", type: "sans-serif" },
  { name: "Golos Text", type: "sans-serif" },
  { name: "Manrope", type: "sans-serif" },
  { name: "Tektur", type: "sans-serif" },
  { name: "Exo 2", type: "sans-serif" },
  { name: "Jura", type: "sans-serif" },
  { name: "Russo One", type: "sans-serif" },
  { name: "Bebas Neue", type: "sans-serif" },
  { name: "Montserrat Alternates", type: "sans-serif" },
  { name: "Stalinist One", type: "sans-serif" },
  { name: "Comfortaa", type: "cursive" },
  { name: "Pacifico", type: "cursive" },
  { name: "Lobster", type: "cursive" },
  { name: "Caveat", type: "cursive" },
  { name: "Marck Script", type: "cursive" },
  { name: "Bad Script", type: "cursive" },
  { name: "Neucha", type: "cursive" },
  { name: "Pangolin", type: "cursive" },
  { name: "Ruslan Display", type: "cursive" },
  { name: "Philosopher", type: "serif" },
  { name: "Cormorant", type: "serif" },
  { name: "Prata", type: "serif" },
  { name: "Yeseva One", type: "serif" },
  { name: "Spectral", type: "serif" },
  { name: "Alegreya", type: "serif" },
  { name: "Merriweather", type: "serif" },
  { name: "Press Start 2P", type: "monospace" },
  { name: "JetBrains Mono", type: "monospace" }
);

fonts.forEach(function (font) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=" + font.name.replace(/ /g, "+") + "&display=swap";
  document.head.appendChild(link);
});