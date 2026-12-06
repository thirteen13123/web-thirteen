const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/1uTrpZ4yxtv-5EoYD7T7v7QZDye9UB5Nb5FPxlfqWBRc/gviz/tq?tqx=out:csv&sheet=Hoja%201";

const RESPALDO_T13 = [
  {
    categoria: "fibra",
    nombre: "Carrete Fibra Drop 1 Hilo G.657A1 (1000m)",
    descripcion: "Bobina de 1000m con acero mensajero de alta resistencia para acometidas aéreas FTTH.",
    precio: "Consultar",
    estado: "Disponible PZO · Mayor y Detal",
    tipoBadge: "stock",
    imagen: "assets/carrete-fibra.jpg",
    destacado: "si",
    botonTexto: "Consultar precio"
  }
];

function parsearCSV(texto) {
  const filas = [];
  let fila = [], celda = "", enComillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i], sig = texto[i + 1];
    if (c === '"' && enComillas && sig === '"') { celda += '"'; i++; }
    else if (c === '"') { enComillas = !enComillas; }
    else if (c === ',' && !enComillas) { fila.push(celda.trim()); celda = ""; }
    else if ((c === '\n' || (c === '\r' && sig === '\n')) && !enComillas) {
      if (c === '\r') i++;
      fila.push(celda.trim());
      if (fila.some(x => x !== "")) filas.push(fila);
      fila = []; celda = "";
    } else { celda += c; }
  }
  if (celda || fila.length) { fila.push(celda.trim()); filas.push(fila); }
  if (filas.length < 2) return [];

  const headers = filas[0].map(h => h.trim());
  return filas.slice(1).map(cols => {
    const obj = {};
    headers.forEach((h, idx) => obj[h] = cols[idx] || "");
    return obj;
  });
}

let cacheCatalogo = null;

async function obtenerCatalogo() {
  if (cacheCatalogo) return cacheCatalogo;
  try {
    const res = await fetch(SHEET_CSV_URL + "&t=" + Date.now());
    if (!res.ok) throw new Error("Error cargando Sheet");
    const csv = await res.text();
    const datos = parsearCSV(csv);
    cacheCatalogo = datos.length ? datos : RESPALDO_T13;
  } catch (e) {
    cacheCatalogo = RESPALDO_T13;
  }
  return cacheCatalogo;
}

async function renderizarCatalogo(contenedorId, opciones = {}) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  contenedor.innerHTML = `<p style="color:#475569; font-size:0.9rem;">Cargando catálogo actualizado...</p>`;
  const items = await obtenerCatalogo();
  const { soloDestacados = false, categoria = "todas" } = opciones;

  const filtrados = items.filter(item => {
    if (!item.nombre) return false;
    const esDestacado = (item.destacado || "").toLowerCase() === "si";
    if (soloDestacados && !esDestacado) return false;
    if (categoria !== "todas" && (item.categoria || "").toLowerCase() !== categoria) return false;
    return true;
  });

  if (!filtrados.length) {
    contenedor.innerHTML = `<p style="color:#475569; font-size:0.9rem;">No hay productos en esta categoría por el momento.</p>`;
    return;
  }

  contenedor.innerHTML = filtrados.map(item => {
    const badgeClass = (item.tipoBadge || "").toLowerCase() === "service" ? "badge-service" : "badge-stock";
    const precio = item.precio || "Consultar";
    const boton = item.botonTexto || "Consultar precio";
    const img = item.imagen || "assets/fusion-caja.jpg";
    const mensajeWa = encodeURIComponent(`Hola Thirteen, me interesa cotizar: ${item.nombre} (${precio})`);
    const esWeb = img.includes("uenorinoco");
    const link = item.nombre.toLowerCase().includes("ftth") && badgeClass === "badge-service"
      ? "ftth.html"
      : esWeb ? "web.html" : `https://wa.me/584220348982?text=${mensajeWa}`;
    const target = link.startsWith("http") ? `target="_blank"` : "";

    return `
      <article class="product-card" data-categoria="${item.categoria}">
        <div>
          <div class="product-media">
            <img src="${img}" alt="${item.nombre}" onerror="this.src='assets/fusion-caja.jpg'">
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.6rem; flex-wrap:wrap;">
            <span class="${badgeClass}" style="margin-bottom:0;">${item.estado || "Disponible"}</span>
            <strong style="font-family:'Space Grotesk',sans-serif; color:#006FFF; font-size:0.95rem;">${precio}</strong>
          </div>
          <h3>${item.nombre}</h3>
          <p>${item.descripcion}</p>
        </div>
        <a href="${link}" ${target} class="card-action">${boton}</a>
      </article>
    `;
  }).join("");
}
