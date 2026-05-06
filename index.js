import 'dotenv/config';
import {
  Client,
  GatewayIntentBits,
  Partials,
  EmbedBuilder,
  ChannelType,
  Events,
} from 'discord.js';

const TOKEN = process.env.DISCORD_BOT_TOKEN;
const WELCOME_CHANNEL_NAME = process.env.WELCOME_CHANNEL_NAME || 'general';

if (!TOKEN) {
  console.error('Missing DISCORD_BOT_TOKEN in your .env file.');
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.GuildMember, Partials.User],
});

const cuteMessages = [
  "a brand new tulip just bloomed in our garden",
  "another soft soul has wandered into our cozy corner",
  "a fresh petal has fallen into the `tulipsoul` family",
  "the garden grew a little sweeter today",
  "a new little tulip has joined our soulful bouquet",
  "someone special just stepped into our pastel paradise",
  "a gentle soul has found their way home",
];

const cuteVibes = [
  "Grab a warm drink, find your favorite channel, and make yourself at home.",
  "Take your time, look around, and let us know your favorite color of tulip.",
  "We saved you a comfy spot. Settle in and bloom with us.",
  "May your stay here be soft, slow, and full of good vibes.",
  "We're so happy you're here. The garden feels brighter already.",
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function findWelcomeChannel(guild) {
  const byName = guild.channels.cache.find(
    (c) =>
      c.type === ChannelType.GuildText &&
      c.name.toLowerCase() === WELCOME_CHANNEL_NAME.toLowerCase(),
  );
  if (byName) return byName;

  if (guild.systemChannel) return guild.systemChannel;

  return guild.channels.cache.find((c) => c.type === ChannelType.GuildText);
}

function buildWelcomePayload(member) {
  const memberCount = member.guild.memberCount;
  const headline = pick(cuteMessages);
  const vibe = pick(cuteVibes);

  const embed = new EmbedBuilder()
    .setColor(0xf7b6d2)
    .setTitle('welcome to `tulipsoul`')
    .setDescription(
      `hi ${member}, ${headline}.\n\n${vibe}`,
    )
    .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
    .addFields(
      {
        name: 'your name',
        value: `${member.user.username}`,
        inline: true,
      },
      {
        name: 'tulip number',
        value: `#${memberCount}`,
        inline: true,
      },
    )
    .setFooter({
      text: '`tulipsoul` · where soft souls bloom',
      iconURL: member.guild.iconURL() ?? undefined,
    })
    .setTimestamp();

  return {
    content: `${member} just joined the garden`,
    embeds: [embed],
    allowedMentions: { users: [member.id] },
  };
}

client.once(Events.ClientReady, (c) => {
  console.log(`tulipsoul welcome bot is online as ${c.user.tag}`);
  console.log(`Watching ${c.guilds.cache.size} server(s).`);
});

client.on(Events.GuildMemberAdd, async (member) => {
  try {
    const channel = findWelcomeChannel(member.guild);
    if (!channel) {
      console.warn(
        `No welcome channel found in guild "${member.guild.name}".`,
      );
      return;
    }

    await channel.send(buildWelcomePayload(member));
  } catch (err) {
    console.error('Failed to send welcome message:', err);
  }
});

client.on(Events.MessageCreate, async (message) => {
  try {
    if (message.author.bot) return;
    if (!message.guild) return;
    if (message.content.trim().toLowerCase() !== '!testwelcome') return;

    const member =
      message.member ??
      (await message.guild.members.fetch(message.author.id).catch(() => null));

    if (!member) {
      await message.reply(
        "couldn't find you as a member of this server, sorry!",
      );
      return;
    }

    await message.channel.send(buildWelcomePayload(member));
  } catch (err) {
    console.error('Failed to handle !testwelcome:', err);
  }
});

client.on(Events.Error, (err) => {
  console.error('Discord client error:', err);
});

client.login(TOKEN).catch((err) => {
  console.error('Failed to log in:', err);
  process.exit(1);
});
