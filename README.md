# CraftServerManager

![CraftServerManager Logo](./logo.png)

![Minecraft Version](https://img.shields.io/badge/Minecraft-1.21%2B-brightgreen)
![Java](https://img.shields.io/badge/Java-17%2B-orange)
![React](https://img.shields.io/badge/React-18-blue)

**All-in-one for Minecraft survival servers**

Transform your survival server into a smooth, modern experience with a cohesive in-game interface and a ready-to-use web dashboard. CraftServerManager brings player onboarding, economy visibility, job statistics, portals, shops, and whitelist management together in one polished package—no bloat, just the features you actually use.

🌐 **[CraftServerManager.com](https://craftservermanager.com)**

---

## ✨ Key Features

### 🎯 Guided Onboarding
- `/register` command to generate registration codes
- Automatic "please register" reminders for unlinked players
- Configurable website redirect for signups

### 🎮 Polished In-Game Interface
- Clickable `/menu` hub (aliases: `/inv`, `/inventory`)
- Centralized access to all server features

### 📍 Essential Commands
- `/coords` – Show/hide HUD coordinates
- `/restart <duration>` – Schedule server restart with countdown (op)
- `/portal` – Create portals within your server

### 💰 Built-In Economy
- Automatic Vault detection
- Customizable currency symbol everywhere (HUD, notifications, web)
- Complete economy dashboard

### 📊 Jobs & Statistics
- Jobs plugin integration for player stats
- Performance trends and analytics
- Leaderboards for top players

### 🏪 Shop Management
- Shops plugin integration
- Player-accessible shop catalog
- Simplified admin management

### 🔄 Scheduled Restarts
- Plan restarts: `/restart 5m`
- Automatic nightly restart window
- Countdown for players

### 🛡️ Security
- Auto-whitelist with pre-approval
- Discord webhooks for join alerts
- JWT-secured HTTP API

### 🌍 Bilingual Out-of-the-Box
- English and French built-in
- Configurable via `config.yml`

### 📱 React Web Dashboard
- Admin settings panel
- Economy & jobs dashboards
- Resource management
- Leaderboards and statistics
- Whitelist management
- Player linking

---

## 🚀 Quick Start

### Installation
1. Download the plugin from [Releases](https://github.com/thibautrey/craftservermanager/releases)
2. Place the JAR in your `plugins/` folder
3. Restart your server
4. Configure `config.yml` with:
   - `port` and `token` for HTTP API
   - `language.plugin`: `en` or `fr`
   - `economy.currency-symbol`: your currency symbol

### Minimal Configuration

```yaml
port: 8080
token: your-secure-token-here
language:
  plugin: en
economy:
  currency-symbol: "💰"
```

---

## 📋 Requirements

- **Minecraft Server**: Spigot/Paper 1.21+
- **Java**: 17+ (matches 1.21)
- **Optional Dependencies**:
  - Vault (for economy integration)
  - Jobs (for job statistics)
  - Shops (for shop management)

---

## 📚 Documentation

- [API Documentation](https://docs.craftservermanager.com/api) – Complete API documentation
- [Configuration Guide](https://docs.craftservermanager.com/config) – Configuration guide
- [Changelog](https://docs.craftservermanager.com/changelog) – Version history

---

## 🎯 Why Servers Love It

✅ Fast onboarding that converts visitors into registered players
✅ Centralized, clean interface—both in-game and web
✅ Minimal setup: drop, configure, launch
✅ Players feel guided, staff saves time
✅ Economy, jobs, shops, and whitelist all in one place

---

## 🔗 Useful Links

- 🌐 [Official Website](https://craftservermanager.com)
- 📖 [Full Documentation](https://docs.craftservermanager.com)
- 🐛 [Report a Bug](https://github.com/thibautrey/craftservermanager/issues)
- 💬 [Discussions](https://github.com/thibautrey/craftservermanager/discussions)

---

**Make your server a premium experience with CraftServerManager! 🎮✨**
