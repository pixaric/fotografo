/*
 * REINIER FOTO | CATÁLOGO DINÁMICO
 * ------------------------------------------------------------
 * Este archivo contiene los datos de los productos y el código
 * que genera automáticamente las tarjetas y los filtros.
 *
 * Para gestionar el catálogo, edita PRODUCTOS. No necesitas
 * modificar el HTML para cambiar nombres, precios o existencias.
 * ------------------------------------------------------------
 */

const PRODUCTOS = [
  
  // ============================================================
  // 1. IMANES
  // Precio y disponibilidad de cada imán.
  // ============================================================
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
  
  // ============================================================
  // 2. TARJETAS
  // Tarjetas personalizadas para distintas ocasiones.
  // ============================================================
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
  
  // ============================================================
  // 3. PORTAFOTOS
  // Cada modelo puede tener su propio precio.
  // ============================================================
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
  
  // ============================================================
  // 4. COMUNIÓN
  // Los diseños 02 y 03 conservan la vista provisional configurada.
  // Para mostrar sus imágenes, cambia emptyPreview a false.
  // ============================================================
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
    "image": "/per/comunión/2.png",
    "imageAlt": "",
    "price": "1,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20detalle%20de%20Comuni%C3%B3n%20Dise%C3%B1o%2002.",
    "emptyPreview": false,
    "placeholderTitle": "Diseño 02",
    "placeholderSubtitle": "Espacio para tu imagen"
  },
  {
    "id": "comunión-03",
    "category": "comunión",
    "label": "Comunión · Diseño 03",
    "name": "Tu diseño favorito",
    "description": "Consulta este modelo y las opciones de personalización disponibles.",
    "image": "/per/comunión/3.png",
    "imageAlt": "",
    "price": "1,00 €",
    "available": true,
    "whatsappUrl": "https://wa.me/34684788438?text=Hola%20Reinier%2C%20quiero%20pedir%20el%20detalle%20de%20Comuni%C3%B3n%20Dise%C3%B1o%2003.",
    "emptyPreview": false,
    "placeholderTitle": "Diseño 03",
    "placeholderSubtitle": "Espacio para tu imagen"
  }
];

// ============================================================
// 5. CONFIGURACIÓN DE CATEGORÍAS
// ============================================================
// La clave debe coincidir con el valor "category" de cada producto
// y con data-product-grid / data-category-section del HTML.
const CATEGORIAS = {
  imanes: "imanes",
  tarjetas: "tarjetas",
  portafotos: "portafotos",
  "comunión": "comunión"
};

// ============================================================
// 6. VALIDACIÓN DE DATOS
// ============================================================
// Comprueba identificadores, categorías y campos básicos para evitar
// tarjetas incompletas o productos duplicados al ampliar el catálogo.
function validarProductos(productos) {
  const ids = new Set();

  productos.forEach((producto, indice) => {
    const numero = indice + 1;

    if (!producto.id || ids.has(producto.id)) {
      console.warn(`[Catálogo] ID vacío o duplicado en el producto ${numero}:`, producto);
    } else {
      ids.add(producto.id);
    }

    if (!Object.prototype.hasOwnProperty.call(CATEGORIAS, producto.category)) {
      console.warn(`[Catálogo] Categoría no reconocida en ${producto.id || numero}:`, producto.category);
    }

    ["label", "name", "price"].forEach(campo => {
      if (!producto[campo]) {
        console.warn(`[Catálogo] Falta "${campo}" en ${producto.id || numero}.`);
      }
    });
  });
}

// ============================================================
// 7. SEGURIDAD: ESCAPAR TEXTO ANTES DE INSERTAR HTML
// ============================================================
// Evita que caracteres especiales de nombres o descripciones se interpreten
// como etiquetas HTML. Mantén esta función al añadir nuevos campos de texto.
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, caracter => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caracter]);
}

// ============================================================
// 8. CREACIÓN DE LA VISTA PREVIA DEL PRODUCTO
// ============================================================
// Si emptyPreview es true, se muestra el espacio provisional.
// Si es false, se carga la imagen indicada en "image".
function renderPreview(producto) {
  if (producto.emptyPreview) {
    return `
      <div class="preview empty">
        <span>
          ${escapeHTML(producto.placeholderTitle || "Diseño")}
          <small>${escapeHTML(producto.placeholderSubtitle || "Espacio para tu imagen")}</small>
        </span>
      </div>`;
  }

  return `
    <div class="preview">
      <img
        src="${escapeHTML(producto.image)}"
        alt="${escapeHTML(producto.imageAlt || producto.name)}"
        loading="lazy"
        decoding="async">
    </div>`;
}

// ============================================================
// 9. BOTÓN DE PEDIDO Y DISPONIBILIDAD
// ============================================================
// available: true muestra el enlace de WhatsApp.
// available: false muestra "Producto agotado" y no permite hacer clic.
function renderOrderButton(producto) {
  if (!producto.available) {
    return '<span class="btn is-disabled" aria-disabled="true">Producto agotado</span>';
  }

  return `
    <a class="btn"
       href="${escapeHTML(producto.whatsappUrl)}"
       target="_blank"
       rel="noopener">
      Pedir este diseño ↗
    </a>`;
}

// ============================================================
// 10. TARJETA COMPLETA DE PRODUCTO
// ============================================================
// Reúne imagen, precio, nombre, descripción y disponibilidad.
function renderProduct(producto) {
  const agotado = producto.available !== true;

  return `
    <article
      class="product-card${agotado ? " is-soldout" : ""}"
      data-category="${escapeHTML(producto.category)}"
      data-stock="${agotado ? "agotado" : "disponible"}">

      <span class="stock-badge">${agotado ? "Agotado" : "Disponible"}</span>

      ${renderPreview(producto)}

      <div class="product-info">
        <div class="product-meta">
          <span class="product-meta-label">${escapeHTML(producto.label)}</span>
          <span class="inline-price">${escapeHTML(producto.price)}</span>
        </div>

        <h3>${escapeHTML(producto.name)}</h3>
        <p>${escapeHTML(producto.description)}</p>

        ${renderOrderButton(producto)}
      </div>
    </article>`;
}

// ============================================================
// 11. GENERAR EL CATÁLOGO EN EL HTML
// ============================================================
// Construye las tarjetas por categoría y las inserta en cada rejilla.
// DocumentFragment reduce las inserciones repetidas en el DOM.
function renderCatalog() {
  const fragmentos = new Map();

  Object.keys(CATEGORIAS).forEach(categoria => {
    fragmentos.set(categoria, document.createDocumentFragment());
  });

  PRODUCTOS.forEach(producto => {
    const fragmento = fragmentos.get(producto.category);

    // Si la categoría no existe en la configuración, se omite el producto.
    if (!fragmento) return;

    const plantilla = document.createElement("template");
    plantilla.innerHTML = renderProduct(producto).trim();

    const tarjeta = plantilla.content.firstElementChild;
    if (tarjeta) fragmento.appendChild(tarjeta);
  });

  fragmentos.forEach((fragmento, categoria) => {
    // Busca la rejilla asociada a la categoría sin depender de CSS.escape().
    const rejillas = document.querySelectorAll("[data-product-grid]");
    const rejilla = Array.from(rejillas).find(
      elemento => elemento.dataset.productGrid === categoria
    );

    if (rejilla) {
      rejilla.replaceChildren(fragmento);
    } else {
      console.warn(`[Catálogo] No existe una rejilla HTML para "${categoria}".`);
    }
  });
}

// ============================================================
// 12. FILTROS DE CATEGORÍAS
// ============================================================
// Los botones deben tener data-filter="todos" o el nombre de una categoría.
// Cada sección HTML debe tener data-category-section con la misma categoría.
function setupFilters() {
  const botones = document.querySelectorAll(".category-btn");
  const secciones = document.querySelectorAll("[data-category-section]");

  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      const seleccion = boton.dataset.filter;

      // Actualiza el estado visual y accesible de los botones.
      botones.forEach(elemento => {
        const activo = elemento === boton;
        elemento.classList.toggle("active", activo);
        elemento.setAttribute("aria-pressed", String(activo));
      });

      // Muestra todas las categorías o solamente la seleccionada.
      secciones.forEach(seccion => {
        const visible =
          seleccion === "todos" ||
          seccion.dataset.categorySection === seleccion;

        seccion.hidden = !visible;
      });
    });
  });
}

// ============================================================
// 13. INICIALIZACIÓN
// ============================================================
// Espera a que el HTML esté listo, actualiza el año, valida los datos,
// genera las tarjetas y activa los filtros.
function iniciarCatalogo() {
  const elementoAnio = document.getElementById("year");

  if (elementoAnio) {
    elementoAnio.textContent = new Date().getFullYear();
  }

  validarProductos(PRODUCTOS);
  renderCatalog();
  setupFilters();
}

// Funciona tanto si el script se carga con defer como si se inserta al final
// del documento. Evita esperar un evento que ya haya ocurrido.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarCatalogo, { once: true });
} else {
  iniciarCatalogo();
}
