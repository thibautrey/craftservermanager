# API Keys Authentication

API Keys provide a secure way to authenticate programmatic access to your CraftServerManager API without requiring JWT bearer tokens. This is ideal for automation scripts, monitoring tools, CI/CD pipelines, and third-party integrations.

## Table of Contents

- [Overview](#overview)
- [Creating API Keys](#creating-api-keys)
- [Using API Keys](#using-api-keys)
- [Managing API Keys](#managing-api-keys)
- [Security Best Practices](#security-best-practices)
- [Integration Examples](#integration-examples)
- [Troubleshooting](#troubleshooting)

## Overview

### What are API Keys?

API Keys are secure, long-lived authentication tokens that allow external applications to interact with your server's API. Unlike JWT tokens that expire after a few hours, API keys remain valid until explicitly revoked.

### Key Features

- ✅ **Admin-level access** - API keys have full administrative privileges
- ✅ **No expiration** - Keys remain valid until deleted
- ✅ **Usage tracking** - Monitor when each key was last used
- ✅ **One-time display** - Full key shown only at creation for security
- ✅ **Easy management** - Create, view, and delete keys from web interface

### Format

API keys follow this format:
```
csm_<32-character-random-string>
```

Example: `csm_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`

## Creating API Keys

### Via Web Interface

1. **Log in as Administrator**
   - Open your CraftServerManager web dashboard
   - Log in with admin credentials

2. **Navigate to API Keys**
   - Click the Settings icon (⚙️)
   - Select the "🔑 API Keys" tab

3. **Create New Key**
   - Enter a descriptive name (e.g., "Monitoring Bot", "Backup Script")
   - Click "Create Key"

4. **Save the Key**
   - ⚠️ **Important**: Copy the full API key immediately
   - This is the **only time** the full key will be displayed
   - Store it securely (password manager, environment variable, etc.)

### Via API (Programmatic)

```bash
curl -X POST \
  -H "Authorization: Bearer <admin_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{"name": "My API Key"}' \
  http://your-server:9123/api/admin/api-keys
```

Response:
```json
{
  "success": true,
  "apiKey": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "key": "csm_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
    "name": "My API Key",
    "createdBy": "admin",
    "createdAt": 1702345678000,
    "lastUsed": 0,
    "isActive": true
  },
  "message": "API key created successfully. Save it now, it won't be shown again."
}
```

## Using API Keys

### Authentication Methods

API keys can be sent in two formats:

#### Method 1: ApiKey Header (Recommended)

```bash
curl -H "Authorization: ApiKey csm_your_api_key_here" \
     http://your-server:9123/api/endpoint
```

#### Method 2: Bearer Header

```bash
curl -H "Authorization: Bearer csm_your_api_key_here" \
     http://your-server:9123/api/endpoint
```

### Supported Endpoints

API keys work with **all admin endpoints**, including:

- `/api/admin/settings` - Server settings
- `/api/admin/server-stats` - Performance monitoring
- `/api/admin/users` - User management
- `/api/admin/features` - Feature toggles
- `/api/admin/restart` - Server restart
- `/api/shop/*` - Shop management
- `/api/player/*` - Player data
- `/api/economy/*` - Economy operations
- And more...

### Example Requests

#### Get Server Statistics

```bash
curl -H "Authorization: ApiKey csm_your_key" \
     http://your-server:9123/api/admin/server-stats
```

#### Fetch Player List

```bash
curl -H "Authorization: ApiKey csm_your_key" \
     http://your-server:9123/api/players
```

#### Schedule Server Restart

```bash
curl -X POST \
  -H "Authorization: ApiKey csm_your_key" \
  -H "Content-Type: application/json" \
  -d '{"delay": "5m"}' \
  http://your-server:9123/api/admin/restart
```

## Managing API Keys

### Viewing API Keys

#### Web Interface

1. Go to Settings → API Keys tab
2. View all keys with:
   - Name and masked preview
   - Creator username
   - Creation date
   - Last used timestamp
   - Active status

#### Via API

```bash
curl -H "Authorization: Bearer <admin_jwt_token>" \
     http://your-server:9123/api/admin/api-keys
```

Response:
```json
{
  "success": true,
  "apiKeys": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Monitoring Bot",
      "keyPreview": "csm_abcd...xyz",
      "createdBy": "admin",
      "createdAt": 1702345678000,
      "lastUsed": 1702456789000,
      "isActive": true
    }
  ]
}
```

### Deleting API Keys

#### Web Interface

1. Go to Settings → API Keys tab
2. Click the delete icon (🗑️) next to the key
3. Confirm deletion

#### Via API

```bash
curl -X DELETE \
  -H "Authorization: Bearer <admin_jwt_token>" \
  http://your-server:9123/api/admin/api-keys/{keyId}
```

## Security Best Practices

### 🔐 Treat API Keys Like Passwords

- **Never commit** API keys to version control (Git)
- **Don't hardcode** keys in source code
- **Use environment variables** or secure vaults
- **Rotate keys** periodically
- **Delete unused keys** immediately

### 📝 Use Descriptive Names

Give each key a clear, descriptive name that identifies:
- What it's used for
- Where it's deployed
- Who/what service uses it

Examples:
- ✅ "Production Monitoring - Prometheus"
- ✅ "CI/CD Pipeline - GitHub Actions"
- ✅ "Backup Script - Daily Cron"
- ❌ "Key 1"
- ❌ "Test"

### 📊 Monitor Usage

Regularly check the "Last Used" timestamp:
- Identify unused keys
- Detect suspicious activity
- Audit access patterns

### 🔄 Key Rotation

Best practices for rotating keys:
1. Create a new key
2. Update services to use the new key
3. Verify the new key works
4. Delete the old key
5. Document the rotation

### 🚫 Revoke Compromised Keys

If a key is compromised:
1. **Delete it immediately** from the web interface
2. Create a new key with a different name
3. Update all services using the old key
4. Review server logs for suspicious activity

## Integration Examples

### Python

```python
import requests
import os

API_KEY = os.environ.get('CRAFTSERVER_API_KEY')
BASE_URL = 'http://your-server:9123/api'

headers = {
    'Authorization': f'ApiKey {API_KEY}'
}

# Get server stats
response = requests.get(f'{BASE_URL}/admin/server-stats', headers=headers)
stats = response.json()

if stats['success']:
    print(f"Current TPS: {stats['current']['tps']}")
    print(f"Online Players: {stats['current']['onlinePlayers']}")
```

### Node.js

```javascript
const axios = require('axios');

const API_KEY = process.env.CRAFTSERVER_API_KEY;
const BASE_URL = 'http://your-server:9123/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Authorization': `ApiKey ${API_KEY}`
  }
});

// Get player list
api.get('/players')
  .then(response => {
    console.log(`Online: ${response.data.online_count} players`);
    console.log(response.data.players);
  })
  .catch(error => console.error(error));
```

### Bash Script

```bash
#!/bin/bash

API_KEY="${CRAFTSERVER_API_KEY}"
BASE_URL="http://your-server:9123/api"

# Get server stats and parse with jq
curl -s -H "Authorization: ApiKey $API_KEY" \
  "$BASE_URL/admin/server-stats" | jq '.current'
```

### GitHub Actions

```yaml
name: Server Health Check
on:
  schedule:
    - cron: '0 */6 * * *'  # Every 6 hours

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - name: Check Server Stats
        env:
          API_KEY: ${{ secrets.CRAFTSERVER_API_KEY }}
        run: |
          response=$(curl -s -H "Authorization: ApiKey $API_KEY" \
            https://your-server.com/api/admin/server-stats)
          
          tps=$(echo $response | jq -r '.current.tps')
          
          if (( $(echo "$tps < 15" | bc -l) )); then
            echo "⚠️ Low TPS detected: $tps"
            exit 1
          fi
          
          echo "✅ Server healthy - TPS: $tps"
```

### Docker Compose

```yaml
version: '3.8'

services:
  monitoring:
    image: my-monitoring-app
    environment:
      - CRAFTSERVER_API_KEY=${CRAFTSERVER_API_KEY}
      - API_URL=http://minecraft-server:9123/api
    restart: unless-stopped
```

## Troubleshooting

### Error: "Invalid authentication credentials"

**Cause**: The API key is incorrect or has been deleted

**Solutions**:
- Verify the API key is correct (check for typos)
- Confirm the key exists in Settings → API Keys
- Check the Authorization header format
- Ensure the key starts with `csm_`

### Error: "Admin authentication required"

**Cause**: Trying to access admin endpoints with a regular user token

**Solutions**:
- Use an API key (API keys have admin access)
- Or use a JWT token from an admin account
- Verify the endpoint requires admin access

### Key Not Working After Server Restart

**Cause**: API keys are persistent, so this shouldn't happen

**Solutions**:
- Check if `plugins/CraftServerManagerPlugin/api-keys.json` exists
- Verify file permissions allow the plugin to read the file
- Check server logs for errors on startup
- Recreate the key if necessary

### Can't Create API Key

**Cause**: Not logged in as administrator

**Solutions**:
- Ensure you're logged in with an admin account
- Check the browser console for errors
- Verify your JWT token hasn't expired
- Try logging out and back in

### API Key Shows "Never Used"

**Cause**: The key hasn't been used yet, or timestamp update failed

**Solutions**:
- Make a test request with the key
- Refresh the page
- Check server logs for errors
- The timestamp updates on each successful request

## Storage Location

API keys are stored in:
```
plugins/CraftServerManagerPlugin/api-keys.json
```

**Security Note**: This file contains sensitive credentials. Ensure:
- Proper file permissions (readable only by server process)
- Include in `.gitignore` if your server config is in version control
- Regular backups (but stored securely)
- Encrypted backups for production servers

## API Reference

### List API Keys

```
GET /api/admin/api-keys
```

**Authentication**: Admin JWT token required

**Response**:
```json
{
  "success": true,
  "apiKeys": [...]
}
```

### Create API Key

```
POST /api/admin/api-keys
```

**Authentication**: Admin JWT token required

**Request Body**:
```json
{
  "name": "Key Name"
}
```

**Response**:
```json
{
  "success": true,
  "apiKey": {
    "id": "...",
    "key": "csm_...",
    "name": "Key Name",
    ...
  }
}
```

### Delete API Key

```
DELETE /api/admin/api-keys/{id}
```

**Authentication**: Admin JWT token required

**Response**:
```json
{
  "success": true,
  "message": "API key deleted successfully"
}
```

---

## Need Help?

- 🌐 Visit [CraftServerManager.com](https://craftservermanager.com)
- 📧 Contact support through the website
- 🐛 Report issues on GitHub (if available)

---

**Last Updated**: December 2025
