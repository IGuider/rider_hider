require('dotenv').config();

const TelegramBot = require('node-telegram-bot-api');

const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: true,
});

function isServiceMessage(msg) {
  return Boolean(
    msg.new_chat_members ||
    msg.left_chat_member ||
    msg.new_chat_title ||
    msg.new_chat_photo ||
    msg.delete_chat_photo ||
    msg.pinned_message ||
    msg.message_auto_delete_timer_changed ||
    msg.video_chat_scheduled ||
    msg.video_chat_started ||
    msg.video_chat_ended ||
    msg.video_chat_participants_invited
  );
}

bot.on('message', async (msg) => {
  if (!isServiceMessage(msg)) return;

  try {
    await bot.deleteMessage(msg.chat.id, msg.message_id);
    console.log(`Deleted service message ${msg.message_id}`);
  } catch (error) {
    console.error('Delete failed:', error.response?.body || error.message);
  }
});

console.log('Rider Hider bot is running...');