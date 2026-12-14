export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: cors });
    const url = new URL(request.url);
    if (url.pathname !== "/analyze") return Response.json({ error: "Not found" }, { status: 404, headers: cors });
    let body;
    try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON" }, { status: 400, headers: cors }); }
    const type = String(body.type || "");
    const text = String(body.text || "").trim();
    if (!["message", "link", "phone"].includes(type) || !text || text.length > 12000) {
      return Response.json({ error: "Invalid input. Text limit: 12000 characters." }, { status: 400, headers: cors });
    }
    if (!env.AI) return Response.json({ error: "Workers AI binding is not configured" }, { status: 503, headers: cors });
    const system = `Ты — аналитик цифрового мошенничества ScamShield. Анализируй только предоставленные данные. Не делай вид, что проверил репутационные базы, владельца номера, DNS, сертификаты или реальный сайт, если таких данных нет. Не называй сообщение безопасным с абсолютной уверенностью. Учитывай контекст, цитирование, отрицание и обычную переписку: фраза «не сообщайте код» не является запросом кода. Не считай одну лишь ссылку или упоминание банка доказательством мошенничества. Верни строго JSON: {"findings":[{"title":"короткий признак","why":"конкретное объяснение по фрагменту","severity":"Критический|Высокий|Средний|Контекстный|Информационный","action":"безопасный следующий шаг"}],"summary":"одно короткое предложение","risk":"Низкий|Повышенный|Высокий"}. Если убедительных сигналов нет, верни пустой findings. Тип входа: ${type}.`;
    try {
      const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: [
          { role: "system", content: system },
          { role: "user", content: text }
        ],
        max_tokens: 900,
        temperature: 0.1
      });
      const raw = result.response || result.output_text || "";
      const match = raw.match(/\{[\s\S]*\}/);
      if (!match) throw new Error("Model returned no JSON");
      const parsed = JSON.parse(match[0]);
      const allowed = new Set(["Критический", "Высокий", "Средний", "Контекстный", "Информационный"]);
      const findings = Array.isArray(parsed.findings) ? parsed.findings.slice(0, 12).map(x => ({
        title: String(x.title || "Подозрительный признак").slice(0, 120),
        why: String(x.why || "").slice(0, 600),
        severity: allowed.has(x.severity) ? x.severity : "Контекстный",
        action: String(x.action || "Проверь информацию через официальный канал.").slice(0, 300)
      })) : [];
      return Response.json({ findings, summary: String(parsed.summary || "").slice(0, 300), risk: parsed.risk || "Низкий", engine: "Workers AI" }, { headers: cors });
    } catch (error) {
      return Response.json({ error: "AI analysis failed", detail: String(error.message || error).slice(0, 180) }, { status: 502, headers: cors });
    }
  }
};