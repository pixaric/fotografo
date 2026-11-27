/* Reinier Foto | Catálogo de productos
   Para añadir o editar productos, modifica únicamente el array PRODUCTOS.
   available: true = Disponible | false = Agotado
*/
const PRODUCTOS = [
  {
    "id": "imanes-01",
    "category": "imanes",
    "label": "Imán · Diseño 01",
    "name": "Marco foto corazón",
    "description": "Solicita este diseño o consulta cómo adaptarlo con tu fotografía.",
    "image": "/per/tarjetas/iman/19.png",
    "imageAlt": "Imán personalizado diseño 01",
    "price": "3,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20im%C3%A1n%20Dise%C3%B1o%2001%20en%20formato%2015x10%20cm.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "imanes-02",
    "category": "imanes",
    "label": "Imán · Diseño 02",
    "name": "Marco foto doble borde",
    "description": "Un detalle personalizado para regalar o conservar.",
    "image": "/per/tarjetas/iman/20.png",
    "imageAlt": "Imán personalizado diseño 01",
    "price": "3,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20im%C3%A1n%20Dise%C3%B1o%2002%20en%20formato%2015x10%20cm.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "imanes-03",
    "category": "imanes",
    "label": "Imán · Diseño 03",
    "name": "Marco foto doble borde",
    "description": "Elige tu favorito y consúltanos los detalles por WhatsApp.",
    "image": "/per/tarjetas/iman/21.png",
    "imageAlt": "Imán personalizado diseño 01",
    "price": "3,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20im%C3%A1n%20Dise%C3%B1o%2003%20en%20formato%2015x10%20cm.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "tarjetas-01",
    "category": "tarjetas",
    "label": "Tarjeta · Diseño 01",
    "name": "Un mensaje con cariño",
    "description": "Una tarjeta especial para acompañar tus regalos.",
    "image": "/per/tarjeta_madre/1.png",
    "imageAlt": "Tarjeta personalizada diseño 01",
    "price": "1,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20la%20tarjeta%20Dise%C3%B1o%2001%20en%20formato%2015x10%20cm.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "tarjetas-02",
    "category": "tarjetas",
    "label": "Tarjeta · Diseño 02",
    "name": "Celebrar contigo",
    "description": "Un diseño para compartir felicitaciones y buenos deseos.",
    "image": "/per/tarjeta_madre/2.png",
    "imageAlt": "Tarjeta personalizada diseño 02",
    "price": "1,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20la%20tarjeta%20Dise%C3%B1o%2002%20en%20formato%2015x10%20cm.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "tarjetas-03",
    "category": "tarjetas",
    "label": "Tarjeta · Diseño 03",
    "name": "Un detalle inolvidable",
    "description": "Escoge este modelo y solicita tu tarjeta personalizada.",
    "image": "/per/tarjeta_madre/3.png",
    "imageAlt": "Tarjeta personalizada diseño 03",
    "price": "1,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20la%20tarjeta%20Dise%C3%B1o%2003%20en%20formato%2015x10%20cm.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "portafotos-01",
    "category": "portafotos",
    "label": "Portafotos · Diseño 01",
    "name": "Un recuerdo para mostrar",
    "description": "Portafoto  tipo corazón con agua y corazones dentro.",
    "image": "/per/portafotos/01.jpg",
    "imageAlt": "Imán personalizado diseño 01",
    "price": "8,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20portafotos%20Dise%C3%B1o%2001.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "portafotos-02",
    "category": "portafotos",
    "label": "Portafotos · Diseño 02",
    "name": "Tus mejores momentos",
    "description": "Portafoto  tipo bola de nieve con agua y corazones dentro.",
    "image": "/per/portafotos/02.jpg",
    "imageAlt": "Imán personalizado diseño 01",
    "price": "8,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20portafotos%20Dise%C3%B1o%2002.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "portafotos-03",
    "category": "portafotos",
    "label": "Portafotos · Diseño 03",
    "name": "Un detalle decorativo",
    "description": "Portafoto  de madera personalizado \"te quiero mucho\".",
    "image": "/per/portafotos/03.jpg",
    "imageAlt": "Imán personalizado diseño 01",
    "price": "9,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20portafotos%20Dise%C3%B1o%2003.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "comunión-01",
    "category": "comunión",
    "label": "Comunión · Diseño 01",
    "name": "Siempre contigo",
    "description": "Consulta este modelo y las opciones de personalización disponibles.",
    "image": "/per/comunión/1.png",
    "imageAlt": "Imán personalizado diseño 01",
    "price": "1,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20detalle%20de%20Comuni%C3%B3n%20Dise%C3%B1o%2001.",
    "emptyPreview": false,
    "placeholderTitle": "",
    "placeholderSubtitle": ""
  },
  {
    "id": "comunión-02",
    "category": "comunión",
    "label": "Comunión · Diseño 02",
    "name": "Un recuerdo cercano",
    "description": "Consulta este modelo y las opciones de personalización disponibles.",
    "image": "",
    "imageAlt": "",
    "price": "1,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20detalle%20de%20Comuni%C3%B3n%20Dise%C3%B1o%2002.",
    "emptyPreview": true,
    "placeholderTitle": "Diseño 02",
    "placeholderSubtitle": "Espacio para tu imagen"
  },
  {
    "id": "comunión-03",
    "category": "comunión",
    "label": "Comunión · Diseño 03",
    "name": "Tu diseño favorito",
    "description": "Consulta este modelo y las opciones de personalización disponibles.",
    "image": "",
    "imageAlt": "",
    "price": "1,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20detalle%20de%20Comuni%C3%B3n%20Dise%C3%B1o%2003.",
    "emptyPreview": true,
    "placeholderTitle": "Diseño 03",
    "placeholderSubtitle": "Espacio para tu imagen"
  }
];

const CATEGORIAS = {
  imanes: "imanes",
  tarjetas: "tarjetas",
  portafotos: "portafotos",
  "comunión": "comunión"
};

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderProduct(product) {
  const soldOut = !product.available;
  const preview = product.emptyPreview
    ? `<div class="preview empty"><span>${escapeHTML(product.placeholderTitle || "Diseño")}<small>${escapeHTML(product.placeholderSubtitle || "Espacio para tu imagen")}</small></span></div>`
    : `<div class="preview"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.imageAlt || product.name)}" loading="lazy" decoding="async"></div>`;

  const orderButton = soldOut
    ? `<span class="btn is-disabled" aria-disabled="true">Producto agotado</span>`
    : `<a class="btn" href="${escapeHTML(product.whatsappUrl)}" target="_blank" rel="noopener">Pedir este diseño ↗</a>`;

  return `
    <article class="product-card${soldOut ? " is-soldout" : ""}" data-category="${escapeHTML(product.category)}" data-stock="${soldOut ? "agotado" : "disponible"}">
      <span class="stock-badge">${soldOut ? "Agotado" : "Disponible"}</span>
      ${preview}
      <div class="product-info">
        <div class="product-meta">
          <span class="product-meta-label">${escapeHTML(product.label)}</span>
          <span class="inline-price">${escapeHTML(product.price)}</span>
        </div>
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>
        ${orderButton}
      </div>
    </article>`;
}

function renderCatalog() {
  const fragments = new Map();
  for (const category of Object.keys(CATEGORIAS)) {
    fragments.set(category, document.createDocumentFragment());
  }

  for (const product of PRODUCTOS) {
    const target = fragments.get(product.category);
    if (!target) continue;
    const template = document.createElement("template");
    template.innerHTML = renderProduct(product).trim();
    target.append(template.content.firstElementChild);
  }

  for (const [category, fragment] of fragments) {
    const grid = document.querySelector(`[data-product-grid="${CSS.escape(category)}"]`);
    if (grid) grid.replaceChildren(fragment);
  }
}

function setupFilters() {
  const buttons = document.querySelectorAll(".category-btn");
  const sections = document.querySelectorAll("[data-category-section]");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      buttons.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      sections.forEach(section => {
        const visible = selected === "todos" || section.dataset.categorySection === selected;
        section.hidden = !visible;
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  renderCatalog();
  setupFilters();
});
