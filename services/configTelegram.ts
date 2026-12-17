import 'dotenv/config';

export default Object.freeze({
  enable: process.env.TEST_TELEGRAM_ENABLE === 'false',
  token: process.env.TEST_TELEGRAM_TOKEN ?? '',
  chatId: process.env.TEST_TELEGRAM_CHAT_ID ?? ''
});
