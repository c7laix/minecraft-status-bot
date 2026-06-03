# 🎮 Minecraft Status Bot

Discord botunun aktivitesində Minecraft serverinizdəki anlıq oyunçu sayını göstərən yüngül bot.

![Status](https://img.shields.io/badge/discord.js-v14-5865F2?style=flat&logo=discord&logoColor=white)
![Minecraft](https://img.shields.io/badge/Minecraft-Java%20Edition-62B47A?style=flat&logo=minecraft&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-v18+-339933?style=flat&logo=node.js&logoColor=white)

---

## 👁️ Necə görünür?

Bot heç bir kanala mesaj göndərmir — yalnız öz aktivitesini yeniləyir:

```
👁️ Watching  🌍 7 oyunçu oynayır | play.server.com
```

Server bağlı olduqda:
```
👁️ Watching  ❌ Server əlçatmazdır
```

---

## ⚙️ Quraşdırma

### Tələblər
- [Node.js](https://nodejs.org) v18 və ya yuxarı
- Discord Bot token ([Discord Developer Portal](https://discord.com/developers/applications))
- Java Edition Minecraft server

### 1. Reponu klonlayın
```bash
git clone https://github.com/istifadəçi_adı/minecraft-status-bot.git
cd minecraft-status-bot
```

### 2. Asılılıqları yükləyin
```bash
npm install
```

### 3. Discord Bot yaradın
1. [discord.com/developers](https://discord.com/developers/applications) → **New Application**
2. Sol menyudan **Bot** → **Reset Token** → tokeni kopyalayın
3. **Privileged Gateway Intents** bölməsindən `Presence Intent`-i aktiv edin
4. Botu serverə əlavə etmək üçün bu linki istifadə edin (CLIENT_ID-ni dəyişdirin):
   ```
   https://discord.com/api/oauth2/authorize?client_id=CLIENT_ID&permissions=0&scope=bot
   ```

### 4. `bot.js`-i konfiqurasiya edin
```js
const config = {
  DISCORD_TOKEN: 'buraya_tokeninizi_yazın',
  MC_HOST: 'minecraft.serveriniz.com',  // və ya IP ünvan
  MC_PORT: 25565,
  UPDATE_INTERVAL_MS: 60_000,           // 60 saniyədə bir yenilə
};
```

### 5. Botu işə salın
```bash
node bot.js
```

---

## 🖥️ Arxa planda işlətmək (PM2)

```bash
npm install -g pm2
pm2 start bot.js --name minecraft-bot
pm2 startup
pm2 save
```

---

## 📦 İstifadə olunan paketlər

| Paket | Məqsəd |
|---|---|
| [discord.js](https://discord.js.org) | Discord API ilə əlaqə |
| [minecraft-server-util](https://github.com/PassTheMayo/minecraft-server-util) | Minecraft server statusu |

---

## 📄 Lisenziya

MIT
