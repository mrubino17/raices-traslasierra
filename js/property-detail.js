(() => {
  const target = document.querySelector("#property-detail");
  if (!target || !Array.isArray(window.RAICES_PROPERTIES)) return;
  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const property = window.RAICES_PROPERTIES.find((item) => item.id === id);
  if (!property) {
    target.innerHTML = '<div class="detail-not-found"><p class="eyebrow">AVISO NO DISPONIBLE</p><h1>No encontramos esta ficha.</h1><a class="text-link" href="index.html#catalogo">Volver al catálogo ↗</a></div>';
    return;
  }
  const details = {
    1: { rooms: "3 ambientes", bedrooms: "2 dormitorios", bathrooms: "2 baños", lot: "1.000 m²", covered: "145 m²", features: ["Galería semicubierta", "Parque arbolado", "Cocina integrada", "Entorno residencial"], description: "Una casa pensada como ejemplo de vivienda serrana, con espacios interiores conectados al exterior y un entorno verde." },
    2: { rooms: "Lote", bedrooms: "—", bathrooms: "—", lot: "1.200 m²", covered: "—", features: ["Vistas abiertas", "Entorno residencial", "Acceso consolidado", "Paisaje serrano"], description: "Un terreno de demostración para imaginar un proyecto propio en un entorno de sierras y vegetación autóctona." },
    3: { rooms: "3 ambientes", bedrooms: "2 dormitorios", bathrooms: "1 baño", lot: "600 m²", covered: "92 m²", features: ["Patio", "Cercanía al río", "Galería", "Entorno tranquilo"], description: "Una propuesta ilustrativa de alquiler temporario, con patio y espacios para disfrutar el ritmo del valle." },
    4: { rooms: "Chacra", bedrooms: "—", bathrooms: "—", lot: "3 ha", covered: "—", features: ["Arboleda", "Superficie amplia", "Entorno rural", "Paisaje abierto"], description: "Una ficha de ejemplo para una propiedad rural, con terreno amplio y paisaje característico de Traslasierra." },
    5: { rooms: "Lote", bedrooms: "—", bathrooms: "—", lot: "640 m²", covered: "—", features: ["Cercanía al centro", "Acceso cómodo", "Servicios en la zona", "Entorno urbano"], description: "Un lote de demostración que representa una búsqueda práctica, cerca de servicios y puntos de referencia de la localidad." },
    6: { rooms: "4 ambientes", bedrooms: "3 dormitorios", bathrooms: "2 baños", lot: "850 m²", covered: "110 m²", features: ["Galería", "Patio", "Cercanía a servicios", "Entorno serrano"], description: "Una casa serrana ilustrativa, pensada como ejemplo de alojamiento para estadías y escapadas en el valle." }
  }[id];
  const operationLabel = property.operation === "Venta" ? "En venta · Demo" : "En alquiler · Demo";
  const gallery = property.gallery || [property.image];
  const galleryMarkup = gallery.map((src, index) => `
    <button class="detail-gallery__thumb${index === 0 ? " is-active" : ""}" type="button" data-gallery-index="${index}" aria-label="Ver imagen de referencia ${index + 1}" aria-pressed="${index === 0}">
      <img src="${src}" alt="" loading="lazy">
    </button>`).join("");
  const message = encodeURIComponent(`Hola, quisiera consultar por la propiedad de demostración "${property.title}" en ${property.locality}. ¿Podrían brindarme más información?`);
  target.innerHTML = `
    <section class="detail-hero">
      <div class="detail-gallery">
        <div class="detail-hero__visual">
          <img id="detail-main-image" src="${gallery[0]}" alt="${property.imageAlt}" fetchpriority="high">
          <span class="property-card__demo">Imagen de referencia · No es esta propiedad</span>
          <span class="detail-hero__counter">01 / ${String(gallery.length).padStart(2,"0")}</span>
        </div>
        <div class="detail-gallery__thumbs" aria-label="Más imágenes de referencia">${galleryMarkup}</div>
        <p class="detail-gallery__caption">Imágenes ilustrativas utilizadas para mostrar la galería del prototipo.</p>
      </div>
      <div class="detail-hero__summary">
        <p class="property-card__location">${property.locality} · Traslasierra, Córdoba</p>
        <span class="detail-status">${operationLabel}</span>
        <h1>${property.title}</h1>
        <p class="detail-hero__description">${details.description}</p>
        <div class="detail-price"><span>VALOR</span><strong>Consultar</strong></div>
        <a class="button button--primary detail-whatsapp" href="https://wa.me/?text=${message}" target="_blank" rel="noopener noreferrer">Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
        <small class="detail-hero__helper">En este prototipo, WhatsApp permite elegir el destinatario. Se configurará el número comercial al finalizar el sitio.</small>
      </div>
    </section>
    <div class="detail-highlights" aria-label="Datos principales">
      <div><span>SUPERFICIE CUBIERTA</span><strong>${details.covered}</strong></div>
      <div><span>TERRENO</span><strong>${details.lot}</strong></div>
      <div><span>AMBIENTES</span><strong>${details.rooms}</strong></div>
      <div><span>LOCALIDAD</span><strong>${property.locality}</strong></div>
    </div>
    <section class="detail-information">
      <div class="detail-information__main">
        <p class="eyebrow">DETALLES DE LA PROPIEDAD</p>
        <h2>Espacio para imaginar tu próximo proyecto.</h2>
        <p>${details.description} Esta información forma parte de un contenido ficticio creado para mostrar la estructura de una ficha inmobiliaria.</p>
        <h3>Características destacadas</h3>
        <ul class="detail-features">${details.features.map((feature) => `<li><span aria-hidden="true">↗</span>${feature}</li>`).join("")}</ul>
      </div>
      <aside class="detail-specs">
        <p class="eyebrow">FICHA TÉCNICA</p>
        <dl>
          <div><dt>Tipo</dt><dd>${property.type === "Campo" ? "Campo y chacra" : property.type}</dd></div>
          <div><dt>Operación</dt><dd>${property.operation}</dd></div>
          <div><dt>Superficie cubierta</dt><dd>${details.covered}</dd></div>
          <div><dt>Superficie de terreno</dt><dd>${details.lot}</dd></div>
          <div><dt>Ambientes</dt><dd>${details.rooms}</dd></div>
          <div><dt>Dormitorios</dt><dd>${details.bedrooms}</dd></div>
          <div><dt>Baños</dt><dd>${details.bathrooms}</dd></div>
        </dl>
        <p class="detail-specs__note">Datos ficticios para el prototipo. No constituyen una oferta inmobiliaria.</p>
      </aside>
    </section>`;
  const mainImage = target.querySelector("#detail-main-image");
  const counter = target.querySelector(".detail-hero__counter");
  target.querySelectorAll("[data-gallery-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.galleryIndex);
      mainImage.src = gallery[index];
      mainImage.alt = `${property.imageAlt} · Imagen de referencia ${index + 1}`;
      counter.textContent = `${String(index + 1).padStart(2,"0")} / ${String(gallery.length).padStart(2,"0")}`;
      target.querySelectorAll("[data-gallery-index]").forEach((thumb) => {
        const active = thumb === button;
        thumb.classList.toggle("is-active", active);
        thumb.setAttribute("aria-pressed", String(active));
      });
    });
  });
  document.title = property.title + " | Raíces Traslasierra";
})();