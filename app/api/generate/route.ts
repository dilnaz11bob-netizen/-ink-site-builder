export async function POST(req: Request) {
  const { name, service, price } = await req.json();

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      max_tokens: 1200,
      temperature: 0.7,
      messages: [{
        role: "user",
        content: `Сделай КОРОТКИЙ сайт как из Pinterest, максимум 1200 токенов. Мастер: ${name}, Услуга: ${service}, Цена: ${price} тг. Розовый фон, заголовок, 2 фото Unsplash, прайс и кнопка WhatsApp. Верни ТОЛЬКО короткий HTML.`
      }],
    }),
  });

  const data = await res.json();
  return Response.json({ html: data.choices[0].message.content });
}
