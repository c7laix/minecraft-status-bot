const { Client, GatewayIntentBits, ActivityType } = require('discord.js');
const mc = require('minecraft-server-util');

// ============================================================
//  KONFİQURASİYA - buradan dəyişdirin
// ============================================================
const config = {
  DISCORD_TOKEN: 'YOUR_DISCORD_BOT_TOKEN',   // Discord bot tokeniniz
  MC_HOST: 'your.minecraft.server.com',       // Minecraft server ünvanı
  MC_PORT: 25565,                             // Minecraft server portu (standart: 25565)
  UPDATE_INTERVAL_MS: 60_000,                 // Neçə millisaniyədə bir yenilənsin (60 san = 1 dəq)
};
// ============================================================

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

async function updateStatus() {
  try {
    const result = await mc.status(config.MC_HOST, config.MC_PORT, {
      timeout: 5000,
    });

    const online = result.players.online;

    await client.user.setPresence({
      activities: [
        {
          name: `🌍 ${online} oyunçu oynayır | ${config.MC_HOST}`,
          type: ActivityType.Watching,
        },
      ],
      status: 'online',
    });

  } catch (err) {
    await client.user.setPresence({
      activities: [
        {
          name: '❌ Server əlçatmazdır',
          type: ActivityType.Watching,
        },
      ],
      status: 'idle',
    });

    console.error(`[${new Date().toLocaleTimeString()}] Server cavab vermədi:`, err.message);
  }
}

client.once('ready', () => {
  console.log(`✅ Bot hazırdır: ${client.user.tag}`);
  updateStatus();
  setInterval(updateStatus, config.UPDATE_INTERVAL_MS);
});

client.login(config.DISCORD_TOKEN);
