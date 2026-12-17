import type { AggregatedResult } from '@jest/test-result';
import config from './configTelegram.ts';
import telegram from './TelegramService.ts';

/**
 * Свой репортер Jest: Jest сам вызывает onRunComplete после полного
 * прогона и передаёт в results сводку по всем тестам.
 */
export default class TelegramReporter {
  async onRunComplete(_contexts: unknown, results: AggregatedResult): Promise<void> {
    console.log(
      '[telegram] enable:',
      config.enable,
      '| chatId:',
      config.chatId,
      '| токен:',
      config.token ? 'задан' : 'ПУСТО'
    );

    if (!config.enable) {
      return;
    }

    const icon = results.success ? '✅' : '❌';
    const message = [
      `${icon} Прогон тестов`,
      `Прошло: ${results.numPassedTests} из ${results.numTotalTests}`,
      `Упало: ${results.numFailedTests}`,
      'Отчёт: https://palonir.github.io/js-aqa-otus-projekt/'
    ].join('\n');

    try {
      await telegram.sendMessage(message);
    } catch (error) {
      console.error('Не удалось отправить уведомление в Telegram:', error);
    }
  }
}
