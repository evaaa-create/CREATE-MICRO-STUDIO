const headingSelect = document.getElementById("heading-font");
const bodySelect = document.getElementById("body-font");
const headingTextInput = document.getElementById("heading-text");
const bodyTextInput = document.getElementById("body-text");
const colorBgInput = document.getElementById("color-bg");
const colorTextInput = document.getElementById("color-text");
const colorHeadingInput = document.getElementById("color-heading");
const previewBox = document.querySelector(".lab-preview");
const previewHeading = document.getElementById("preview-heading");
const previewBody = document.getElementById("preview-body");
const savedList = document.getElementById("saved-list");
const presetList = document.getElementById("preset-list");
const moodSelect = document.getElementById("mood-select");
const exportCode = document.getElementById("export-code");
const copyMessage = document.getElementById("copy-message");

function fillFontSelect(select, defaultName) {
  select.innerHTML = fonts.map(function (font) {
    const selected = font.name === defaultName ? "selected" : "";
    return `<option value="${font.name}" ${selected}>${font.name} (${font.type})</option>`;
  }).join("");
}

function fillMoodSelect() {
  const moods = [];
  presetPairs.forEach(function (pair) {
    if (!moods.includes(pair.mood)) {
      moods.push(pair.mood);
    }
  });

  moodSelect.innerHTML = '<option value="all">Все настроения</option>' + moods.map(function (mood) {
    return `<option value="${mood}">${mood}</option>`;
  }).join("");
}

function updateExport() {
  const headingFont = headingSelect.value;
  const bodyFont = bodySelect.value;
  const fontLink = `<link href="https://fonts.googleapis.com/css2?family=${headingFont.replaceAll(" ", "+")}&family=${bodyFont.replaceAll(" ", "+")}&display=swap" rel="stylesheet">`;
  const css = `body {
  font-family: "${bodyFont}", sans-serif;
  background-color: ${colorBgInput.value};
  color: ${colorTextInput.value};
}

h1, h2, h3 {
  font-family: "${headingFont}", serif;
  color: ${colorHeadingInput.value};
}`;

  exportCode.textContent = fontLink + "\n\n" + css;
}

function updatePreview() {
  previewHeading.style.fontFamily = `"${headingSelect.value}", serif`;
  previewBody.style.fontFamily = `"${bodySelect.value}", sans-serif`;
  previewHeading.textContent = headingTextInput.value;
  previewBody.textContent = bodyTextInput.value;

  previewBox.style.setProperty("--preview-bg", colorBgInput.value);
  previewBox.style.setProperty("--preview-text", colorTextInput.value);
  previewBox.style.setProperty("--preview-heading", colorHeadingInput.value);

  updateExport();
}

function pickRandomFont() {
  const index = Math.floor(Math.random() * fonts.length);
  return fonts[index].name;
}

function randomPair() {
  headingSelect.value = pickRandomFont();
  bodySelect.value = pickRandomFont();
  updatePreview();
}

function renderPresets() {
  const mood = moodSelect.value;

  presetList.innerHTML = presetPairs.map(function (pair, index) {
    if (mood !== "all" && pair.mood !== mood) return "";
    return `
      <article class="card">
        <h3 style="font-family: '${pair.heading}', serif">${pair.name}</h3>
        <p style="font-family: '${pair.body}', sans-serif">${pair.heading} + ${pair.body}</p>
        <p class="status">${pair.mood}</p>
        <button class="button" type="button" data-preset="${index}">Применить</button>
      </article>
    `;
  }).join("");
}

function applyPreset(index) {
  const pair = presetPairs[index];
  headingSelect.value = pair.heading;
  bodySelect.value = pair.body;
  updatePreview();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function isKnownFont(name) {
  return fonts.some(function (font) {
    return font.name === name;
  });
}

function getSavedPairs() {
  const raw = localStorage.getItem("savedPairs");
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (error) {
    return [];
  }
}

function storePairs(pairs) {
  localStorage.setItem("savedPairs", JSON.stringify(pairs));
}

function savePair() {
  const pairs = getSavedPairs();
  pairs.push({ heading: headingSelect.value, body: bodySelect.value });
  storePairs(pairs);
  renderSavedPairs();
}

function deletePair(index) {
  const pairs = getSavedPairs();
  pairs.splice(index, 1);
  storePairs(pairs);
  renderSavedPairs();
}

function renderSavedPairs() {
  const pairs = getSavedPairs();

  if (pairs.length === 0) {
    savedList.innerHTML = "<p class='status'>Пока нет сохранённых пар.</p>";
    return;
  }

  savedList.innerHTML = pairs.map(function (pair, index) {
    if (!isKnownFont(pair.heading) || !isKnownFont(pair.body)) return "";
    return `
      <article class="card saved-pair">
        <h3 style="font-family: '${pair.heading}', serif">${pair.heading}</h3>
        <p style="font-family: '${pair.body}', sans-serif">Основной текст: ${pair.body}</p>
        <button class="button" type="button" data-index="${index}">Удалить</button>
      </article>
    `;
  }).join("");
}

function copyExport() {
  if (!navigator.clipboard) {
    copyMessage.textContent = "Копирование недоступно. Выдели код и скопируй вручную (Ctrl+C).";
    return;
  }

  navigator.clipboard.writeText(exportCode.textContent).then(function () {
    copyMessage.textContent = "Скопировано!";
  }).catch(function () {
    copyMessage.textContent = "Не удалось скопировать. Выдели код и скопируй вручную (Ctrl+C).";
  });
}

fillFontSelect(headingSelect, "Playfair Display");
fillFontSelect(bodySelect, "Inter");
fillMoodSelect();
renderPresets();
updatePreview();
renderSavedPairs();

headingSelect.addEventListener("change", updatePreview);
bodySelect.addEventListener("change", updatePreview);
headingTextInput.addEventListener("input", updatePreview);
bodyTextInput.addEventListener("input", updatePreview);
colorBgInput.addEventListener("input", updatePreview);
colorTextInput.addEventListener("input", updatePreview);
colorHeadingInput.addEventListener("input", updatePreview);
moodSelect.addEventListener("change", renderPresets);

document.getElementById("random-pair").addEventListener("click", randomPair);
document.getElementById("save-pair").addEventListener("click", savePair);
document.getElementById("copy-css").addEventListener("click", copyExport);

savedList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  deletePair(Number(button.dataset.index));
});

presetList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-preset]");
  if (!button) return;
  applyPreset(Number(button.dataset.preset));
});