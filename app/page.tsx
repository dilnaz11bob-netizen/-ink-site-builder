"use client";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("Аяулым");
  const [service, setService] = useState("Маникюр");
  const [price, setPrice] = useState("8000");
  const [html, setHtml] = useState("");
  const [loading, setLoading] = useState(false);

  async function makeSite() {
    setLoading(true);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, service, price }),
    });
    const data = await res.json();
    setHtml(data.html);
    setLoading(false);
  }

  return (
    <div style={{ background: "#FFE9F0", minHeight: "100vh", padding: 20, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 32, fontWeight: 900 }}>PINK SITE BUILDER ✦</h1>
      <p>Выбери свой вайб, а я сделаю тебе сайт как в Pinterest</p>

      <div style={{ background: "white", padding: 20, borderRadius: 20, maxWidth: 400 }}>
        <p>Как тебя зовут?</p>
        <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #FF5CA8" }} />
        <p>Что продаёшь?</p>
        <input value={service} onChange={(e) => setService(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #FF5CA8" }} />
        <p>Цена в тенге?</p>
        <input value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #FF5CA8" }} />

        <button onClick={makeSite} style={{ marginTop: 20, width: "100%", padding: 14, background: "#FF5CA8", color: "white", border: "none", borderRadius: 20, fontWeight: 900, fontSize: 16 }}>
          {loading ? "Делаю сайт... 💖" : "СДЕЛАТЬ САЙТ"}
        </button>
      </div>

      {html && (
        <div style={{ marginTop: 20, background: "white", borderRadius: 20, overflow: "hidden" }}>
          <p style={{ padding: 10 }}>Вот твой сайт, смотри:</p>
          <iframe srcDoc={html} style={{ width: "100%", height: 600, border: "none" }} />
        </div>
      )}
    </div>
  );
}
