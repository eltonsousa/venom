const venom = require("venom-bot");

venom
  .create({
    session: "new-session",
    multidevice: true,
    headless: "new",
  })
  .then((client) => start(client))
  .catch((erro) => {
    console.log(erro);
  });

function start(client) {
  client.onMessage((message) => {
    const msg = message.body.toLowerCase();

    // 1. Apresenta o cardápio ao usuário
    if (msg === "oi" || msg === "olá" || msg === "menu") {
      const menuText =
        "Olá! Bem-vindo(a) à nossa lanchonete! Qual lanche você gostaria de pedir?\n\n🍔 *Cardápio:*\n1. X-Salada\n2. X-Bacon\n3. Hot Dog\n\nPor favor, digite o *número* da opção.";
      client.sendText(message.from, menuText);
    }
    // 2. O usuário escolhe um lanche pelo número
    else if (msg === "1") {
      const confirmText = `Você escolheu um *X-Salada*. Para confirmar o pedido, digite *4*.`;
      client.sendText(message.from, confirmText);
    } else if (msg === "2") {
      const confirmText = `Você escolheu um *X-Bacon*. Para confirmar o pedido, digite *4*.`;
      client.sendText(message.from, confirmText);
    } else if (msg === "3") {
      const confirmText = `Você escolheu um *Hot Dog*. Para confirmar o pedido, digite *4*.`;
      client.sendText(message.from, confirmText);
    }
    // 3. O usuário digita o número 4 para confirmar o pedido
    else if (msg === "4") {
      const finalText =
        "Seu pedido foi confirmado com sucesso! Em breve, você receberá a confirmação de entrega.\n\nObrigado por comprar conosco!";
      client.sendText(message.from, finalText);
    }
    // 4. Resposta para qualquer outra mensagem
    else {
      client.sendText(
        message.from,
        'Desculpe, não entendi. Por favor, digite "menu" para ver nosso cardápio.'
      );
    }
  });
}
