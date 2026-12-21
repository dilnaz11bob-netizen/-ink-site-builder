export async function POST(req: Request) {
  const { name, service, price } = await req.json();
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Authorization": `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: `Сделай сайт как из Pinterest. Мастер: ${name}, Услуга: ${service}, Цена: ${price} тг. Розовый, Coquette, фотки Unsplash, карточки в 2 колонки, прайс и кнопка WhatsApp. Верни ТОЛЬКО HTML.` }],
    }),
  });
  const data = await res.json();
  return Response.json({ html: data.choices[0].message.content });
}
