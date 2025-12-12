# CraftServerManager Documentation & API

![CraftServerManager Logo](./logo.png)

Welcome to the **official CraftServerManager documentation**, available at
👉 **https://docs.craftservermanager.com**

This documentation site is the **single source of truth** for everything related to **CraftServerManager**:
- how the platform works,
- how to configure it,
- and how to integrate with it programmatically via its REST API.

CraftServerManager is an **all-in-one management platform for Minecraft survival servers**, combining a **Spigot/Paper plugin** with a **modern web dashboard** and a **secure API**.

---

## 🧩 What is CraftServerManager?

CraftServerManager is designed to give both **server owners** and **players** a polished, game-like experience — without requiring technical expertise.

It consists of three tightly integrated parts:

### 🎮 Minecraft Plugin (Spigot / Paper)
Installed directly on your server, the plugin:
- Collects live server data (players, economy, jobs, shops, lands, etc.)
- Provides in-game GUIs (menus, profiles, leaderboards)
- Handles secure authentication between the server and the web platform

### 🌐 Web Dashboard
A hosted web interface that allows:
- Server administration from any browser
- Player account linking
- Economy, jobs, shops and land visualization
- Offline features (shops, stats, profiles)
- Premium features such as Stripe-powered payments (optional)

### 🔌 REST API
A secure API used by:
- The Minecraft plugin
- The web dashboard
- Third-party tools and integrations

The API allows full programmatic access to CraftServerManager features using **API keys** and **role-based permissions**.

---

## 📘 What You’ll Find in These Docs

This documentation covers **real, concrete usage**, not just reference material.

### 🛠 Getting Started
- Installation & first launch
- Server ↔ dashboard linking
- Initial configuration

### 🔐 Authentication & Security
- API key creation and management
- Permission scopes
- Rate limiting
- Error handling

### 📡 API Reference
Detailed endpoint documentation for:
- Authentication
- Players
- Whitelist
- Economy
- Jobs
- Shops
- Lands & server data
- Admin & maintenance actions

Each endpoint includes:
- HTTP method & path
- Required permissions
- Request/response examples
- Common error cases

### ⚙️ Configuration
- Plugin configuration options
- Environment variables
- Recommended production settings

### 📜 Changelog
- Versioned history
- Breaking changes
- Migration notes

---

## 🚀 Quick Start (Local Docs Development)

These docs are built with [VitePress](https://vitepress.dev/).

```bash
npm install
npm run docs:dev
