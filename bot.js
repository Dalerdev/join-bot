require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const BOT_TOKEN = process.env.BOT_TOKEN || 'YOUR_BOT_TOKEN_HERE';

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

// Удаляем сообщения о вступлении и выходе
bot.on('message', async (msg) => {
  try {
    // Кто-то вступил в группу
    if (msg.new_chat_members) {
      await bot.deleteMessage(msg.chat.id, msg.message_id);
      console.log(`✅ Удалено сообщение о вступлении в чате: ${msg.chat.title}`);
    }

    // Кто-то вышел или был удалён из группы
    if (msg.left_chat_member) {
      await bot.deleteMessage(msg.chat.id, msg.message_id);
      console.log(`✅ Удалено сообщение о выходе в чате: ${msg.chat.title}`);
    }
  } catch (err) {
    console.error('❌ Ошибка удаления:', err.message);
  }
});

console.log('🤖 CleanBot ishga tushdi!');
