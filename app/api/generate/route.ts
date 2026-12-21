import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

const STYLE_DNA = `
Ты - дизайнер в стиле PINK Y2K из Pinterest.
Цвета: фон #FFE9F0, акцент #FF5CA8, текст #1A1A1A.
Запрещено: синий, фиолетовый, скучный серый.
Верни ТОЛЬКО готовый HTML код, без объяснений.
`;

export async function POST(req: Request) {
  const { name, service, price } = await req.json();

  const msg = await client.messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 4000,
    system: STYLE_DNA,
    messages: [{ 
      role: "user", 
      content: `Сделай сайт. Имя: ${name}. Услуга: ${service}. Цена: ${price} тг. Кнопка: Записаться в WhatsApp.` 
    }],
  });

  return Response.json({ html: msg.content[0].text });
}
