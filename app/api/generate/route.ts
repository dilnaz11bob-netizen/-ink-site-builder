 export async function POST(req: Request) {
  const { name, service, price } = await req.json();

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: `Сделай красивый одностраничный сайт для девушки. Имя: ${name}. Услуга: ${service}. Цена: ${price} тенге. Стиль: розовый, Pinterest, Coquette, сердечки, кнопка "Записаться в WhatsApp". Верни ТОЛЬКО HTML код, без лишних слов.`,
        },
      ],
    }),
  });

  const data = await res.json();
  const html = data.choices?.[0]?.message?.content || "<h1>Ошибка, попробуй ещё раз</h1>";

  return Response.json({ html });
}
