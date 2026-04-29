const { Client, GatewayIntentBits } = require('discord.js');
const http = require('http');

// --- BAGIAN PANCINGAN AGAR ONLINE ---
http.createServer((req, res) => {
  res.write('Miku-chan is online!');
  res.end();
}).listen(process.env.PORT || 8080);
// ------------------------------------

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Log in sebagai ${client.user.tag}! Miku-chan siap membantu.`);
});

client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  if (message.content.toLowerCase() === 'halo miku') {
    message.reply('Halo! Aku Miku-chan. Ada yang bisa aku bantu?');
  }
});

client.login(process.env.DISCORD_TOKEN);
