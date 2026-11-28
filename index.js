export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("iPhone Monitor KG работает");
    }

    const update = await request.json();
    const message = update.message;

    if (message?.text === "/start") {
      await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: message.chat.id,
          text: "Привет! iPhone Monitor KG подключается. 🍏"
        })
      });
    }

    return new Response("OK");
  }
};