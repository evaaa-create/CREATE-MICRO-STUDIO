function renderResources() {
  const container = document.getElementById("resource-list");
  if (!container) return;

  resources.forEach(function (item) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = pick(item, "title");

    const meta = document.createElement("p");
    meta.className = "status";
    meta.textContent = t("resources.file") + " " + item.type + " · " + item.date;

    const description = document.createElement("p");
    description.textContent = pick(item, "description");

    const link = document.createElement("a");
    link.className = "button";
    link.href = item.file;
    link.setAttribute("download", "");
    link.textContent = t("resources.download");

    card.appendChild(title);
    card.appendChild(meta);
    card.appendChild(description);
    card.appendChild(link);
    container.appendChild(card);
  });
}

renderResources();