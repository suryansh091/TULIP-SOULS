# tulipsoul welcome bot

A cute Discord bot that sends a soft, pastel welcome embed (with a ping) to the `general` channel whenever someone new joins the **tulipsoul** server.

## What it does

- Listens for new members joining your server.
- Sends a cute pink embed in the `general` channel.
- Pings the new member so they get a notification.
- Includes their avatar, username, and "tulip number" (member count).
- Picks from a few rotating cute messages so it never feels repetitive.

## Setup

You need **Node.js 18 or newer** installed.

1. **Unzip the folder** and open a terminal inside it.

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create your `.env` file** by copying the example:
   ```bash
   cp .env.example .env
   ```
   Then open `.env` and paste your bot token:
   ```
   DISCORD_BOT_TOKEN=your-actual-token-here
   WELCOME_CHANNEL_NAME=general
   ```

4. **Run the bot:**
   ```bash
   npm start
   ```

You should see:
```
tulipsoul welcome bot is online as YourBotName#1234
```

## Getting a bot token

1. Go to https://discord.com/developers/applications
2. Click **New Application**, give it a name (like "tulipsoul").
3. Go to the **Bot** tab → click **Reset Token** → copy the token.
4. **IMPORTANT**: On that same Bot page, scroll down to **Privileged Gateway Intents** and turn on:
   - ✅ **SERVER MEMBERS INTENT**

   Without this, the bot cannot detect when someone joins.
5. Paste the token into your `.env` file.

## Inviting the bot to your server

1. In the Developer Portal, go to **OAuth2 → URL Generator**.
2. Under **Scopes**, check `bot`.
3. Under **Bot Permissions**, check:
   - View Channels
   - Send Messages
   - Embed Links
   - Mention Everyone (only needed if you want pings to work in restricted channels)
4. Copy the generated URL at the bottom, open it in your browser, and add the bot to your **tulipsoul** server.

## Testing the welcome message

Type `!testwelcome` in any text channel where the bot can read messages, and it will post the welcome embed addressed to you — perfect for previewing without needing a new member to actually join.

> Note: this requires the **MESSAGE CONTENT INTENT** to be enabled in the Developer Portal (Bot tab → Privileged Gateway Intents).

## Customizing

- **Change the welcome channel:** edit `WELCOME_CHANNEL_NAME` in `.env` (default: `general`).
- **Change the messages:** open `index.js` and edit the `cuteMessages` and `cuteVibes` arrays.
- **Change the embed color:** look for `setColor(0xf7b6d2)` in `index.js` (it's currently soft tulip pink).

## Hosting

To keep the bot running 24/7 you'll need to host it somewhere (a small VPS, Replit, Railway, Fly.io, a Raspberry Pi at home, etc). Just upload the folder, set the `DISCORD_BOT_TOKEN` env var, and run `npm install && npm start`.

Have fun in the garden 🌷
