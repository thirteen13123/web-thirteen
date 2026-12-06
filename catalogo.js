const CATALOGO_T13 = [
  {
    id: "carrete-drop-1000",
    categoria: "fibra",
    nombre: "Carrete Fibra Drop 1 Hilo G.657A1 (1000m)",
    descripcion: "Bobina de 1000m con acero mensajero de alta resistencia para acometidas aéreas FTTH.",
    precio: "Consultar", // Cambia por ej: "$55"
    estado: "Disponible PZO · Mayor y Detal",
    tipoBadge: "stock",
    imagen: "assets/carrete-fibra.jpg",
    destacado: true,
    botonTexto: "Consultar precio"
  },
  {
    id: "conectores-sc-apc",
    categoria: "conectores",
    nombre: "Conectores Rápidos SC/APC (Pack x10)",
    descripcion: "Conectores mecánicos de baja pérdida de inserción (< 0.3 dB) para terminación en campo.",
    precio: "Consultar",
    estado: "En Stock · Entrega Inmediata",
    tipoBadge: "stock",
    imagen: "assets/conectores-sc.jpg",
    destacado: true,
    botonTexto: "Pedir lote"
  },
  {
    id: "patch-cord-sc-apc",
    categoria: "conectores",
    nombre: "Patch Cord Óptico SC/APC a SC/APC 3m",
    descripcion: "Cordón simplex monomodo G.657A2 de 3.0mm para conexión de ONU y roseta óptica.",
    precio: "Consultar",
    estado: "En Stock · Mayor y Detal",
    tipoBadge: "stock",
    imagen: "assets/conectores-sc.jpg",
    destacado: false,
    botonTexto: "Cotizar"
  },
  {
    id: "caja-nap-16",
    categoria: "fibra",
    nombre: "Caja NAP 16 Puertos Preconectorizada",
    descripcion: "Caja de distribución exterior IP65 con splitter PLC 1x16 SC/APC y bandeja de fusión.",
    precio: "Consultar",
    estado: "Disponible PZO",
    tipoBadge: "stock",
    imagen: "assets/fusion-caja.jpg",
    destacado: false,
    botonTexto: "Consultar precio"
  },
  {
    id: "splitter-plc-1x8",
    categoria: "fibra",
    nombre: "Splitter Óptico PLC 1x8 SC/APC",
    descripcion: "Divisor óptico balanceado en módulo ABS o mini tubo de acero para cajas NAP y mufas.",
    precio: "Consultar",
    estado: "En Stock",
    tipoBadge: "stock",
    imagen: "assets/fusion-caja.jpg",
    destacado: false,
    botonTexto: "Pedir lote"
  },
  {
    id: "onu-gpon-dual",
    categoria: "equipos",
    nombre: "ONU GPON Dual Band AC1200 (2.4G / 5G)",
    descripcion: "Terminal óptica cliente compatible con OLTs Huawei, ZTE, VSOL y C-Data. Puertos Gigabit.",
    precio: "Consultar",
    estado: "Disponible PZO",
    tipoBadge: "stock",
    imagen: "assets/antena-enlace.jpg",
    destacado: false,
    botonTexto: "Consultar precio"
  },
  {
    id: "router-mikrotik",
    categoria: "equipos",
    nombre: "Router MikroTik RouterOS (Gestión PPPoE)",
    descripcion: "Enrutador para administración de nodos, colas simples, VLANs y balanceo de carga.",
    precio: "Consultar",
    estado: "Bajo Pedido / Stock",
    tipoBadge: "stock",
    imagen: "assets/antena-enlace.jpg",
    destacado: false,
    botonTexto: "Cotizar equipo"
  },
  {
    id: "servicio-ftth-mikrotik",
    categoria: "servicios",
    nombre: "Instalación FTTH & Enlaces MikroTik",
    descripcion: "Tendido de fibra, configuración PPPoE en RouterOS y certificación óptica con power meter.",
    precio: "A cotizar",
    estado: "Servicio Técnico · Campo",
    tipoBadge: "service",
    imagen: "assets/power-meter.jpg",
    destacado: true,
    urlPersonalizada: "ftth.html",
    botonTexto: "Ver especificaciones"
  },
  {
    id: "servicio-desarrollo-web",
    categoria: "servicios",
    nombre: "Desarrollo Web & Despliegue Cloud",
    descripcion: "Sitios web rápidos, limpios y estructurados por módulos para instituciones y empresas.",
    precio: "A cotizar",
    estado: "Software · Arquitectura MPA",
    tipoBadge: "service",
    imagen: "assets/web-uenorinoco.jpg",
    destacado: true,
    urlPersonalizada: "web.html",
    botonTexto: "Ver proyectos reales"
  }
];

function renderizarCatalogo(contenedorId, opciones = {}) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  const { soloDestacados = false, categoria = "todas" } = opciones;

  const filtrados = CATALOGO_T13.filter(item => {
    if (soloDestacados && !item.destacado) return false;
    if (categoria !== "todas" && item.categoria !== categoria) return false;
    return true;
  });

  contenedor.innerHTML = filtrados.map(item => {
    const badgeClass = item.tipoBadge === "service" ? "badge-service" : "badge-stock";
    const mensajeWa = encodeURIComponent(`Hola Thirteen, me interesa cotizar: ${item.nombre} (${item.precio})`);
    const link = item.urlPersonalizada || `https://wa.me/584220348982?text=${mensajeWa}`;
    const target = item.urlPersonalizada ? "" : `target="_blank"`;

    return `
      <article class="product-card" data-categoria="${item.categoria}">
        <div>
          <div class="product-media">
            <img src="${item.imagen}" alt="${item.nombre}" onerror="this.src='assets/fusion-caja.jpg'">
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.6rem; flex-wrap:wrap;">
            <span class="${badgeClass}" style="margin-bottom:0;">${item.estado}</span>
            <strong style="font-family:'Space Grotesk',sans-serif; color:#006FFF; font-size:0.95rem;">${item.precio}</strong>
          </div>
          <h3>${item.nombre}</h3>
          <p>${item.descripcion}</p>
        </div>
        <a href="${link}" ${target} class="card-action">${item.botonTexto}</a>
      </article>
    `;
  }).join("");
}
