function renderUpdates() {
  const container = document.getElementById("updates-list");
  if (!container) return;

  const sorted = updates.slice().sort(function (a, b) {
    return new Date(b.date) - new Date(a.date);
  });

  sorted.forEach(function (item) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
   title.textContent = pick(item, "title");

    const date = document.createElement("p");
    date.className = "status";
    date.textContent = item.date;

    const text = document.createElement("p");
    text.textContent = pick(item, "text");

    card.appendChild(title);
    card.appendChild(date);
    card.appendChild(text);
    container.appendChild(card);
  });
}

renderUpdates();