function createCharacterPlaceholder(name, description) {
  return `
    <div class="character-placeholder">
      <strong>${name}</strong>
      <p>${description}</p>
    </div>
  `;
}

const miraSlot = document.getElementById("mira-slot");
const bitSlot = document.getElementById("bit-slot");

if (miraSlot) {
  miraSlot.innerHTML = createCharacterPlaceholder("Mira", "Здесь будет Mira: творческая сторона студии.");
}

if (bitSlot) {
  bitSlot.innerHTML = createCharacterPlaceholder("Bit", "Здесь будет Bit: цифровой помощник.");
}