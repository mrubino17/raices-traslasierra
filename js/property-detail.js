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
    1: { rooms: "3 ambientes", bedrooms: "2 dormitorios", bathrooms: "2 baños", lot: "1.000 m²", features: ["Galería semicubierta", "Parque arbolado", "Cocina integrada", "Entorno residencial"], description: "Una casa pensada como ejemplo de vivienda serrana, con espacios interiores conectados al exterior y un entorno verde." },
    2: { rooms: "Lote", bedrooms: "—", bathrooms: "—", lot: "1.200 m²", features: ["Vistas abiertas", "Entorno residencial", "Acceso consolidado", "Paisaje serrano"], description: "Un terreno de demostración para imaginar un proyecto propio en un entorno de sierras y vegetación autóctona." },
    3: { rooms: "3 ambientes", bedrooms: "2 dormitorios", bathrooms: "1 baño", lot: "600 m²", features: ["Patio", "Cercanía al río", "Galería", "Entorno tranquilo"], description: "Una propuesta ilustrativa de alquiler temporario, con patio y espacios para disfrutar el ritmo del valle." },
    4: { rooms: "Chacra", bedrooms: "—", bathrooms: "—", lot: "3 ha", features: ["Arboleda", "Superficie amplia", "Entorno rural", "Paisaje abierto"], description: "Una ficha de ejemplo para una propiedad rural, con terreno amplio y paisaje característico de Traslasierra." },
    5: { rooms: "Lote", bedrooms: "—", bathrooms: "—", lot: "640 m²", features: ["Cercanía al centro", "Acceso cómodo", "Servicios en la zona", "Entorno urbano"], description: "Un lote de demostración que representa una búsqueda práctica, cerca de servicios y puntos de referencia de la localidad." },
    6: { rooms: "4 ambientes", bedrooms: "3 dormitorios", bathrooms: "2 baños", lot: "850 m²", features: ["Galería", "Patio", "Cercanía a servicios", "Entorno serrano"], description: "Una casa serrana ilustrativa, pensada como ejemplo de alojamiento para estadías y escapadas en el valle." }
  }[id];
  const operationLabel = property.operation === "Venta" ? "En venta · Demo" : "En alquiler · Demo";
  target.innerHTML = `
    <section class="detail-hero">
      <div class="detail-hero__visual">
        <img src="${property.image}" alt="${property.imageAlt}" fetchpriority="high">
        <span class="property-card__demo">Imagen de referencia · No es esta propiedad</span>
        <span class="detail-hero__counter">FOTO DE REFERENCIA</span>
      </div>
      <div class="detail-hero__summary">
        <p class="property-card__location">${property.locality} · Traslasierra, Córdoba</p>
        <span class="detail-status">${operationLabel}</span>
        <h1>${property.title}</h1>
        <p class="detail-hero__description">${details.description}</p>
        <div class="detail-price"><span>VALOR</span><strong>Consultar</strong></div>
      </div>
    </section>
    <section class="detail-information">
      <div class="detail-information__main">
        <p class="eyebrow">DETALLES DE LA PROPIEDAD</p>
        <h2>Espacio para imaginar tu próximo proyecto.</h2>
        <p>${details.description} Esta información forma parte de un contenido ficticio creado para mostrar la estructura de una ficha inmobiliaria.</p>
        <h3>Características destacadas</h3>
        <ul class="detail-features">${details.features.map((feature) => `<li><span aria-hidden="true">↗</span>${feature}</li>`).join("")}</ul>
      </div>
      <aside class="detail-specs">
        <p class="eyebrow">RESUMEN</p>
        <dl>
          <div><dt>Tipo</dt><dd>${property.type === "Campo" ? "Campo y chacra" : property.type}</dd></div>
          <div><dt>Operación</dt><dd>${property.operation}</dd></div>
          <div><dt>Superficie cubierta / referencia</dt><dd>${property.area}</dd></div>
          <div><dt>Superficie de terreno</dt><dd>${details.lot}</dd></div>
          <div><dt>Ambientes</dt><dd>${details.rooms}</dd></div>
          <div><dt>Dormitorios</dt><dd>${details.bedrooms}</dd></div>
          <div><dt>Baños</dt><dd>${details.bathrooms}</dd></div>
        </dl>
        <p class="detail-specs__note">Datos ficticios para el prototipo. No constituyen una oferta inmobiliaria.</p>
      </aside>
    </section>`;
  document.title = property.title + " | Raíces Traslasierra";
})();