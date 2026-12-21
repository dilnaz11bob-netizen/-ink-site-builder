export async function POST(req: Request) {
  const { name, service, price } = await req.json();

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: `Сделай красивый одностраничный сайт. Имя: ${name}. Услуга: ${service}. Цена: ${price} тенге. Стиль: розовый, Pinterest, Coquette. Верни ТОЛЬКО HTML код.` }],
      }),
    });
    const data = await res.json();
    if (data.choices?.[0]?.message?.content) {
      return Response.json({ html: data.choices[0].message.content });
    }
  } catch (e) {}

  // Если Groq не ответил — делаем красивый сайт сами, без ошибки
  const html = `
    <div style="background:#FFE9F0;min-height:100vh;font-family:sans-serif;text-align:center;padding:40px 20px">
      <h1 style="font-size:42px;margin:0">✦ ${name} ✦</h1>
      <p style="font-size:20px;color:#FF5CA8;font-weight:700">${service}</p>
      <div style="background:white;max-width:400px;margin:30px auto;padding:30px;border-radius:30px;box-shadow:0 10px 30px rgba(255,92,168,0.2)">
        <p style="font-size:28px;margin:0">💖 ${service} 💖</p>
        <p style="font-size:36px;font-weight:900;margin:15px 0">${price} тг</p>
        <p>Запись открыта, мест мало!</p>
        <a href="https://wa.me/77000000000" style="display:block;background:#FF5CA8;color:white;padding:16px;border-radius:20px;text-decoration:none;font-weight:900;font-size:18px">Записаться в WhatsApp</a>
      </div>
      <p>сделано с любовью в PINK SITE BUILDER</p>
    </div>
  `;
  return Response.json({ html });
}
