document.addEventListener("DOMContentLoaded", () => {
  // 1. Transición suave al hacer clic en enlaces internos (.html)
  document.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (
      href &&
      !href.startsWith("http") &&
      !href.startsWith("mailto:") &&
      !href.startsWith("#") &&
      !link.hasAttribute("target")
    ) {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        document.body.classList.add("t13-page-exit");
        setTimeout(() => {
          window.location.href = href;
        }, 180);
      });
    }
  });

  // 2. Widget Asistente Técnico T13
  const widgetHTML = `
    <div id="t13-chat-box" class="t13-chat-box" style="display:none;">
      <div class="t13-chat-header">
        <div class="t13-chat-title">
          <span class="t13-badge">T13</span>
          <span class="t13-dot"></span>
          <strong>Asistente Técnico T13</strong>
        </div>
        <button id="t13-close" aria-label="Cerrar">✕</button>
      </div>
      <div id="t13-messages" class="t13-messages">
        <div class="t13-msg bot">Indica qué instalación FTTH (-12 a -18 dBm), insumos G.657.A2 o proyecto web necesitas y te armo la lista técnica.</div>
      </div>
      <div id="t13-wa-bar" class="t13-wa-bar" style="display:none;">
        <a id="t13-wa-link" href="https://wa.me/584220348982" target="_blank">Enviar pedido a WhatsApp →</a>
      </div>
      <form id="t13-form" class="t13-form">
        <input id="t13-input" type="text" placeholder="Ej: 300m fibra G.657.A2 y 4 conectores..." autocomplete="off" required />
        <button type="submit">➤</button>
      </form>
    </div>

    <button id="t13-fab" class="t13-fab" aria-label="Abrir Asistente Técnico T13">
      <span class="t13-fab-logo">T13</span>
      <span class="t13-dot"></span>
    </button>
  `;

  document.body.insertAdjacentHTML("beforeend", widgetHTML);

  const fab = document.getElementById("t13-fab");
  const box = document.getElementById("t13-chat-box");
  const closeBtn = document.getElementById("t13-close");
  const form = document.getElementById("t13-form");
  const input = document.getElementById("t13-input");
  const messages = document.getElementById("t13-messages");
  const waBar = document.getElementById("t13-wa-bar");
  const waLink = document.getElementById("t13-wa-link");

  fab.addEventListener("click", () => {
    box.style.display = box.style.display === "none" ? "flex" : "none";
    if (box.style.display === "flex") input.focus();
  });

  closeBtn.addEventListener("click", () => {
    box.style.display = "none";
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    messages.insertAdjacentHTML("beforeend", `<div class="t13-msg user">${text.replace(/</g, "&lt;")}</div>`);
    input.value = "";
    messages.scrollTop = messages.scrollHeight;

    const loadingId = "t13-load-" + Date.now();
    messages.insertAdjacentHTML("beforeend", `<div id="${loadingId}" class="t13-msg bot">Calculando especificaciones...</div>`);
    messages.scrollTop = messages.scrollHeight;

    try {
      const res = await fetch("/.netlify/functions/asistente", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      const reply = data.reply || "Sin respuesta.";
      document.getElementById(loadingId).innerHTML = reply.replace(/\n/g, "<br>");

      const waText = encodeURIComponent(`Hola Thirteen, consulté con el Asistente T13 sobre:\n"${text}"\n\nRecomendación:\n${reply}`);
      waLink.href = `https://wa.me/584220348982?text=${waText}`;
      waBar.style.display = "block";
    } catch {
      document.getElementById(loadingId).textContent = "No disponible en vista local. Publica en Netlify o escríbenos por WhatsApp.";
    }
    messages.scrollTop = messages.scrollHeight;
  });
});