import config from './configTelegram.ts';

const sendMessage = async (message: string): Promise<void> => {
  if (!config.enable) {
    return;
  }

  if (!config.token || !config.chatId) {
    console.warn('Telegram включён, но токен или chat id не заданы — уведомление пропущено');
    return;
  }

  const res = await fetch(`https://api.telegram.org/bot${config.token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: config.chatId,
      text: message
    })
  });

  if (!res.ok) {
    console.error('Ошибка отправки в Telegram:', await res.text());
  }
};

export default { sendMessage };
