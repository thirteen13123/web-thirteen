exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { message } = JSON.parse(event.body || "{}");
    if (!message) {
      return { statusCode: 400, body: JSON.stringify({ error: "Mensaje vacío" }) };
    }

    const systemPrompt = `Eres el Asistente Técnico de Thirteen (T13), empresa en Puerto Ordaz, Edo. Bolívar, Venezuela.
Responde de forma directa, técnica y concisa (máximo 4-5 líneas o lista corta), sin saludos largos ni adornos.
Cubre exactamente estas 3 divisiones:
1. INSUMOS DE RED (Mayor y detal en PZO): Carretes de Fibra Drop 1 Hilo G.657.A2 de baja pérdida por curvatura (1000m/2000m), Conectores rápidos SC/APC y SC/UPC, Rosetas ópticas, Acopladores, Patch cords, Routers Dual Band, ONUs y equipos MikroTik.
2. DESPLIEGUE FTTH & REDES: Acometidas aéreas FTTH, fusión y conectorización certificada con power meter en ventana óptica óptima (-12 a -18 dBm, evitando tanto atenuación crítica como saturación por encima de -8 dBm), enlaces inalámbricos, configuración PPPoE en MikroTik RouterOS v7, VLANs y cableado estructurado Cat6.
3. DESARROLLO WEB: Sitios web multipágina (MPA) rápidos, código limpio, diseño responsivo y despliegue en la nube.
Si el cliente pide un proyecto o instalación, calcula los materiales o pasos exactos y dile que presione el botón de abajo para enviar el pedido a WhatsApp (+58 422-0348982). No inventes precios en dólares ni bolívares; indica que la cotización exacta se confirma por WhatsApp.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 350 }
        })
      }
    );

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No pude procesar la consulta. Escríbenos directo al WhatsApp +58 422-0348982.";

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply: "Error de conexión con el asistente. Contáctanos directo por WhatsApp." })
    };
  }
};