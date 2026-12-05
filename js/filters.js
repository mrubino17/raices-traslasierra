(() => {
  const form = document.querySelector("#property-filters");
  const grid = document.querySelector("#property-grid");
  const count = document.querySelector("#results-count");
  const empty = document.querySelector("#catalog-empty");
  if (!form || !grid || !Array.isArray(window.RAICES_PROPERTIES)) return;
  const fields = { operation: form.elements.operation, type: form.elements.type, locality: form.elements.locality, query: form.elements.query };

  function render() {
    const operation = fields.operation.value;
    const type = fields.type.value;
    const locality = fields.locality.value;
    const query = fields.query.value.trim().toLocaleLowerCase("es");
    const results = window.RAICES_PROPERTIES.filter((p) => {
      const searchable = [p.title, p.type, p.locality, p.detail].join(" ").toLocaleLowerCase("es");
      return (!operation || p.operation === operation) && (!type || p.type === type)
        && (!locality || p.locality === locality) && (!query || searchable.includes(query));
    });
    grid.innerHTML = results.map((p) => `
      <article class="property-card">
        <div class="property-card__visual">
          <img src="${p.image}" alt="${p.imageAlt}" loading="lazy" decoding="async">
          <span class="property-card__demo">Imagen de referencia</span><span class="property-card__type">${p.operation}</span>
        </div>
        <div class="property-card__body">
          <p class="property-card__location">${p.locality} <span>·</span> Traslasierra</p>
          <h3>${p.title}</h3><p class="property-card__detail">${p.detail}</p>
          <div class="property-card__facts"><span><small>SUPERFICIE</small>${p.area}</span><span><small>OPERACIÓN</small>${p.operation}</span></div>
          <div class="property-card__bottom"><strong>${p.price}</strong><a href="propiedad.html?id=${p.id}" aria-label="Ver ficha de ${p.title}">Ver ficha ↗</a></div>
        </div>
      </article>`).join("");
    count.textContent = results.length === 1 ? "1 aviso de demostración" : `${results.length} avisos de demostración`;
    empty.hidden = results.length !== 0;
    grid.hidden = results.length === 0;
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); render(); });
  form.addEventListener("change", render);
  form.addEventListener("input", render);
  form.addEventListener("reset", () => setTimeout(render, 0));
  document.querySelectorAll("[data-category-link]").forEach((link) => link.addEventListener("click", () => {
    fields.type.value = link.dataset.categoryLink;
    render();
  }));
  render();
})();