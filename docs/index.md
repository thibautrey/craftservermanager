---
layout: home

hero:
  name: "CraftServerManager API"
  text: "Complete REST API Documentation"
  tagline: A powerful HTTP API for managing your Minecraft survival server
  image:
    src: /logo.svg
    alt: CraftServerManager
  actions:
    - theme: brand
      text: Get Started
      link: /getting-started
    - theme: alt
      text: View API Reference
      link: /api/
    - theme: alt
      text: GitHub
      link: https://github.com/thibautrey/craftservermanager

features:
  - icon: 🔐
    title: JWT Authentication
    details: Secure your API endpoints with JSON Web Tokens for reliable user authentication and authorization.
  
  - icon: 👥
    title: Player Management
    details: Comprehensive endpoints for managing players, whitelist, inventory, and player statistics.
  
  - icon: 💰
    title: Economy System
    details: Full economy integration with balance management, transaction history, and market pricing.
  
  - icon: 🏪
    title: Shop Integration
    details: Manage shop items, weekly deals, and player purchases through convenient API endpoints.
  
  - icon: 💼
    title: Jobs System
    details: Access job information, player job stats, and manage job memberships.
  
  - icon: 🎯
    title: Teleportation
    details: Programmatic teleportation of players to coordinates or other players.
  
  - icon: 📊
    title: Server Stats
    details: Monitor server health, performance metrics, and player activity in real-time.
  
  - icon: ⚙️
    title: Admin Controls
    details: Powerful admin endpoints for server configuration, user management, and system control.
  
  - icon: 🏆
    title: Leaderboards
    details: Track and display player rankings, achievements, and statistics.
---

## Quick Example

```bash
# Authenticate
curl -X POST https://your-server:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"player","password":"pass123"}'

# Get player info
curl https://your-server:8080/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## What's Included

The CraftServerManager API provides a comprehensive REST interface for:

- **Authentication & Authorization**: Register, login, and manage user sessions
- **Whitelist Management**: Add, remove, and check whitelist status
- **Player Operations**: View online players, inventories, and statistics
- **Economy**: Check balances, transaction history, and market prices
- **Shop System**: Browse items, make purchases, and manage weekly deals
- **Jobs Integration**: View job info and manage player job memberships
- **Admin Tools**: Server settings, user management, restart scheduling
- **Teleportation**: Move players programmatically
- **Leaderboards**: Access player rankings and achievements

## Technology Stack

- **HTTP Server**: Built on Java's `com.sun.net.httpserver`
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: SQLite for persistent storage
- **Integration**: Vault (economy), Jobs, Shops plugins

## Community & Support

- [GitHub Repository](https://github.com/thibautrey/craftservermanager)
- [Report Issues](https://github.com/thibautrey/craftservermanager/issues)
- [Official Website](https://craftservermanager.com)
