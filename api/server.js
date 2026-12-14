'use strict';

const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const {
  Client,
  GatewayIntentBits,
  Events,
  PermissionFlagsBits
} = require('discord.js');

const PORT = Number(process.env.PORT || 3000);
const TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = process.env.GUILD_ID || '1553349960899235972';
const MEMBER_ROLE_ID = process.env.MEMBER_ROLE_ID || '1558166193909538947';
const CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
const SESSION_SECRET = process.env.SESSION_SECRET;
const FRONTEND_URL = (process.env.FRONTEND_URL || 'https://sladestone-gtahub.github.io/').replace(/\/?$/, '/');
const OAUTH_REDIRECT_URI = process.env.OAUTH_REDIRECT_URI || 'https://sladestone-gtahubgithubio-production.up.railway.app/auth/callback';
const CORS_ORIGINS = (process.env.CORS_ORIGINS || 'https://sladestone-gtahub.github.io')
  .split(',')
  .map(value => value.trim())
  .filter(Boolean);

const WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL || '';
const WEBHOOK_COOLDOWN_MS = 8000;

// Canal del que se leen las imágenes para la galería.
const GALLERY_CHANNEL_ID = process.env.DISCORD_CHANNEL_ID || '1553349962723762249';

// Canal al que se envían los reportes del panel.
const WEBHOOK_CHANNEL_ID = process.env.DISCORD_WEBHOOK_CHANNEL_ID || '1558167848705073204';

const DEFAULT_RANK_ROLE_MAP = {
  '1575268237090881716': 'LÍDER',
  '1575268321421434880': 'MANO DERECHA',
  '1578209418112278618': 'MIEMBRO',
  '1578209332472979627': 'JUNIOR'
};

function parseRankRoleMap() {
  if (!process.env.RANK_ROLE_MAP) return DEFAULT_RANK_ROLE_MAP;

  try {
    const value = JSON.parse(process.env.RANK_ROLE_MAP);

    if (!value || Array.isArray(value) || typeof value !== 'object') {
      throw new Error('Expected JSON object');
    }

    return value;
  } catch (error) {
    console.error('RANK_ROLE_MAP inválido; usando valores por defecto:', error.message);
    return DEFAULT_RANK_ROLE_MAP;
  }
}

const RANK_ROLE_MAP = parseRankRoleMap();
const rankPriority = Object.keys(RANK_ROLE_MAP);

if (!TOKEN) {
  console.error('Falta DISCORD_TOKEN. Configuralo en Railway → Variables.');
  process.exit(1);
}

if (!CLIENT_ID || !CLIENT_SECRET || !SESSION_SECRET) {
  console.error('Faltan DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET o SESSION_SECRET en Railway → Variables.');
  process.exit(1);
}

const app = express();
app.disable('x-powered-by');

app.use(cors({
  origin(origin, callback) {
    if (!origin || CORS_ORIGINS.includes('*') || CORS_ORIGINS.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origen no autorizado por CORS.'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Accept', 'Content-Type', 'Authorization']
}));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.MessageContent
  ]
});

let activeGuild = null;
let ready = false;
let lastSyncAt = null;
let syncError = null;
let syncing = false;

const oauthStates = new Map();
const lastWebhookSend = new Map();

function memberRank(member) {
  for (const roleId of rankPriority) {
    if (member.roles.cache.has(roleId)) {
      return {
        name: RANK_ROLE_MAP[roleId],
        roleId
      };
    }
  }

  return {
    name: 'SIN RANGO',
    roleId: null
  };
}

function publicMember(member) {
  const user = member.user;
  const rank = memberRank(member);

  return {
    id: user.id,
    displayName: member.displayName || user.globalName || user.username,
    username: user.username,
    globalName: user.globalName || null,
    avatarUrl: user.displayAvatarURL({
      size: 128,
      extension: 'png'
    }),
    rank: rank.name,
    rankRoleId: rank.roleId,
    status: ['online', 'idle', 'dnd', 'offline'].includes(member.presence?.status)
      ? member.presence.status
      : 'offline'
  };
}

function getMembers() {
  if (!activeGuild) return [];

  const members = [];

  for (const member of activeGuild.members.cache.values()) {
    const hasGeneralRole = member.roles.cache.has(MEMBER_ROLE_ID);
    const hasRankRole = rankPriority.some(id => member.roles.cache.has(id));

    if ((!hasGeneralRole && !hasRankRole) || member.user.bot) continue;

    members.push(publicMember(member));
  }

  const statusOrder = {
    online: 0,
    idle: 1,
    dnd: 2,
    offline: 3
  };

  const rankOrder = new Map(
    rankPriority.map((id, index) => [RANK_ROLE_MAP[id], index])
  );

  members.sort((a, b) =>
    statusOrder[a.status] - statusOrder[b.status] ||
    (rankOrder.get(a.rank) ?? 999) - (rankOrder.get(b.rank) ?? 999) ||
    a.displayName.localeCompare(b.displayName, 'es')
  );

  return members;
}

async function syncMembers() {
  if (!activeGuild || syncing) return;

  syncing = true;

  try {
    await activeGuild.members.fetch({ withPresences: true });

    lastSyncAt = new Date().toISOString();
    syncError = null;

    console.log(`Sincronización completa: ${getMembers().length} miembros Blood Moon.`);
  } catch (error) {
    syncError = error.message;
    console.error('Error sincronizando miembros:', error);
  } finally {
    syncing = false;
  }
}

function signSession(userId) {
  const payload = Buffer.from(
    JSON.stringify({
      sub: userId,
      exp: Math.floor(Date.now() / 1000) + 8 * 60 * 60
    })
  ).toString('base64url');

  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  return `${payload}.${signature}`;
}

function verifySession(token) {
  if (!token || typeof token !== 'string') return null;

  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;

  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest();

  let received;

  try {
    received = Buffer.from(signature, 'base64url');
  } catch {
    return null;
  }

  if (
    received.length !== expected.length ||
    !crypto.timingSafeEqual(received, expected)
  ) {
    return null;
  }

  try {
    const data = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    );

    if (!data.sub || !data.exp || data.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

function getBearerSession(req) {
  const token = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  return verifySession(token);
}

async function getAuthorizedMember(req) {
  const session = getBearerSession(req);
  if (!session || !activeGuild) return null;

  const member = await activeGuild.members.fetch(session.sub).catch(() => null);
  if (!member || member.user.bot) return null;

  const allowed = member.roles.cache.has(MEMBER_ROLE_ID) ||
    rankPriority.some(roleId => member.roles.cache.has(roleId));

  return allowed ? member : null;
}

function redirectWithError(res, message) {
  return res.redirect(
    `${FRONTEND_URL}#auth_error=${encodeURIComponent(message)}`
  );
}

app.get('/', (_req, res) => {
  res.type('text').send(
    'Blood Moon Discord API activa. Rutas: /health, /api/members, /members, /api/images, /auth/discord, /auth/callback, /api/me, POST /api/webhook.'
  );
});

app.get('/health', (_req, res) => {
  res.set('Cache-Control', 'no-store').json({
    ok: true,
    discordReady: ready,
    guildLoaded: Boolean(activeGuild),
    lastSyncAt,
    syncError,
    webhookConfigured: Boolean(WEBHOOK_URL),
    memberCount: getMembers().length,
    galleryChannelId: GALLERY_CHANNEL_ID
  });
});

function membersHandler(_req, res) {
  res.set('Cache-Control', 'no-store');

  if (!ready || !activeGuild) {
    return res.status(503).json({
      ready: false,
      error: 'El bot todavía no terminó de conectarse con Discord.',
      members: []
    });
  }

  const members = getMembers();

  return res.json({
    ready: true,
    guildId: GUILD_ID,
    updatedAt: lastSyncAt,
    total: members.length,
    online: members.filter(member => member.status === 'online').length,
    members
  });
}

app.get('/api/members', membersHandler);
app.get('/members', membersHandler);

// Galería privada: devuelve imágenes adjuntas a mensajes del canal configurado.
app.get('/api/images', async (req, res) => {
  res.set('Cache-Control', 'private, no-store');

  if (!ready || !activeGuild) {
    return res.status(503).json({
      ready: false,
      error: 'El bot todavía no terminó de conectarse con Discord.'
    });
  }

  const member = await getAuthorizedMember(req);

  if (!member) {
    return res.status(401).json({
      error: 'Iniciá sesión con una cuenta que tenga un rol de Blood Moon para ver la galería.'
    });
  }

  if (!client.options.intents.has(GatewayIntentBits.MessageContent)) {
    return res.status(503).json({
      error: 'Message Content Intent no está habilitado en el código del bot.'
    });
  }

  const limitValue = Number.parseInt(String(req.query.limit || '60'), 10);
  const limit = Number.isFinite(limitValue)
    ? Math.max(1, Math.min(100, limitValue))
    : 60;

  const before = req.query.before ? String(req.query.before) : null;

  if (before && !/^\d{17,20}$/.test(before)) {
    return res.status(400).json({
      error: 'El cursor de paginación no es válido.'
    });
  }

  try {
    const channel = await client.channels.fetch(GALLERY_CHANNEL_ID);

    if (!channel || !channel.isTextBased() || !channel.messages) {
      return res.status(404).json({
        error: 'No se encontró el canal de imágenes o no es un canal de texto.'
      });
    }

    if (channel.guildId !== GUILD_ID) {
      return res.status(400).json({
        error: 'El canal configurado no pertenece al servidor de Blood Moon.'
      });
    }

    const permissions = channel.permissionsFor(client.user);
    const canView = permissions?.has(PermissionFlagsBits.ViewChannel);
    const canReadHistory = permissions?.has(PermissionFlagsBits.ReadMessageHistory);

    if (!canView || !canReadHistory) {
      return res.status(403).json({
        error: 'Al bot le faltan los permisos Ver canal y Leer el historial de mensajes.'
      });
    }

    const messages = await channel.messages.fetch({
      limit,
      ...(before ? { before } : {})
    });

    const images = [];
    const seenUrls = new Set();

    function isImageFile(name, contentType) {
      const mime = String(contentType || '').toLowerCase();

      return mime.startsWith('image/') ||
        /\.(png|jpe?g|gif|webp|avif|bmp)$/i.test(String(name || ''));
    }

    function addImage(message, data) {
      const url = data.url;

      if (!url || !/^https:\/\//i.test(url) || seenUrls.has(url)) return;

      seenUrls.add(url);

      images.push({
        id: `${message.id}-${images.length}`,
        url,
        filename: data.filename || 'Imagen de Discord',
        width: data.width || null,
        height: data.height || null,
        caption: String(message.cleanContent || '').trim().slice(0, 220),
        createdAt: message.createdAt?.toISOString() || null
      });
    }

    for (const message of messages.values()) {
      for (const attachment of message.attachments.values()) {
        if (!isImageFile(attachment.name, attachment.contentType)) continue;

        addImage(message, {
          url: attachment.url,
          filename: attachment.name,
          width: attachment.width,
          height: attachment.height
        });
      }

      for (const embed of message.embeds) {
        if (embed.image?.url) {
          addImage(message, {
            url: embed.image.url,
            filename: 'Imagen incrustada',
            width: embed.image.width,
            height: embed.image.height
          });
        }
      }
    }

    // Discord devuelve los mensajes en orden descendente.
    // El último es el más antiguo de esta página.
    const oldestMessage = messages.size ? messages.last() : null;

    return res.json({
      ready: true,
      channelId: GALLERY_CHANNEL_ID,
      channelName: channel.name || 'Galería de Discord',
      total: images.length,
      images,
      nextBefore: oldestMessage?.id || null,
      hasMore: messages.size === limit,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error cargando galería de Discord:', error);

    return res.status(502).json({
      error: 'No se pudieron leer las imágenes. Revisá el canal y los permisos del bot.'
    });
  }
});

app.get('/auth/discord', (_req, res) => {
  const state = crypto.randomBytes(24).toString('hex');
  oauthStates.set(state, Date.now() + 10 * 60 * 1000);

  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: OAUTH_REDIRECT_URI,
    response_type: 'code',
    scope: 'identify',
    state
  });

  res.redirect(`https://discord.com/oauth2/authorize?${params.toString()}`);
});

app.get('/auth/callback', async (req, res) => {
  const { code, state, error } = req.query;

  if (error) {
    return redirectWithError(res, 'Discord canceló el inicio de sesión.');
  }

  const expiresAt = oauthStates.get(state);
  oauthStates.delete(state);

  if (!code || !state || !expiresAt || expiresAt < Date.now()) {
    return redirectWithError(res, 'La autorización venció. Volvé a intentarlo.');
  }

  try {
    const tokenResponse = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        grant_type: 'authorization_code',
        code: String(code),
        redirect_uri: OAUTH_REDIRECT_URI
      })
    });

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.access_token) {
      throw new Error('Discord no pudo validar la autorización.');
    }

    const userResponse = await fetch('https://discord.com/api/users/@me', {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`
      }
    });

    const user = await userResponse.json();

    if (!userResponse.ok || !user.id) {
      throw new Error('No se pudo obtener tu cuenta de Discord.');
    }

    if (!activeGuild) {
      throw new Error('El bot todavía no está conectado al servidor.');
    }

    const member = await activeGuild.members.fetch(user.id).catch(() => null);

    if (!member || member.user.bot) {
      throw new Error('Tu cuenta no pertenece al servidor de Blood Moon.');
    }

    const hasGeneralRole = member.roles.cache.has(MEMBER_ROLE_ID);
    const hasRankRole = rankPriority.some(id => member.roles.cache.has(id));

    if (!hasGeneralRole && !hasRankRole) {
      throw new Error('Tu cuenta no tiene un rango o rol de Blood Moon.');
    }

    const session = signSession(user.id);

    return res.redirect(
      `${FRONTEND_URL}#discord_token=${encodeURIComponent(session)}`
    );
  } catch (err) {
    console.error('Discord OAuth callback:', err.message);

    return redirectWithError(
      res,
      err.message || 'No se pudo iniciar sesión con Discord.'
    );
  }
});

app.get('/api/me', async (req, res) => {
  res.set('Cache-Control', 'no-store');

  const session = getBearerSession(req);

  if (!session) {
    return res.status(401).json({
      error: 'Sesión vencida o inválida.'
    });
  }

  if (!activeGuild) {
    return res.status(503).json({
      error: 'El bot todavía no está conectado al servidor.'
    });
  }

  try {
    const member = await activeGuild.members.fetch(session.sub).catch(() => null);

    if (!member || member.user.bot) {
      return res.status(403).json({
        error: 'Ya no pertenecés al servidor de Blood Moon.'
      });
    }

    const hasGeneralRole = member.roles.cache.has(MEMBER_ROLE_ID);
    const hasRankRole = rankPriority.some(id => member.roles.cache.has(id));

    if (!hasGeneralRole && !hasRankRole) {
      return res.status(403).json({
        error: 'Tu cuenta ya no tiene un rol de Blood Moon.'
      });
    }

    return res.json({
      user: publicMember(member)
    });
  } catch (err) {
    console.error('Error validando sesión:', err.message);

    return res.status(500).json({
      error: 'No se pudo validar tu sesión.'
    });
  }
});

function chunkMessage(text, max = 1900) {
  const chunks = [];
  let current = '';

  for (const line of text.split('\n')) {
    if (current && current.length + line.length + 1 > max) {
      chunks.push(current);
      current = '';
    }

    current = current ? `${current}\n${line}` : line;

    while (current.length > max) {
      chunks.push(current.slice(0, max));
      current = current.slice(max);
    }
  }

  if (current) chunks.push(current);

  return chunks;
}

async function deliver(parts) {
  let sent = 0;

  try {
    const channel = await client.channels.fetch(WEBHOOK_CHANNEL_ID);

    if (!channel?.isTextBased()) {
      throw new Error('El canal no es de texto.');
    }

    for (const part of parts) {
      await channel.send({
        content: part,
        allowedMentions: { parse: [] }
      });

      sent++;
    }

    return;
  } catch (error) {
    console.error('Envío por el canal:', error.message);

    if (sent > 0 || !WEBHOOK_URL) throw error;
  }

  for (const part of parts) {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        content: part,
        username: 'Blood Moon · Panel',
        allowed_mentions: { parse: [] }
      })
    });

    if (!response.ok) {
      throw new Error(`Discord respondió ${response.status}`);
    }
  }
}

app.post('/api/webhook', express.json({ limit: '32kb' }), async (req, res) => {
  res.set('Cache-Control', 'no-store');

  const session = getBearerSession(req);

  if (!session) {
    return res.status(401).json({
      error: 'Sesión vencida o inválida. Volvé a ingresar con Discord.'
    });
  }

  if (!activeGuild) {
    return res.status(503).json({
      error: 'El bot todavía no está conectado al servidor.'
    });
  }

  const member = await activeGuild.members.fetch(session.sub).catch(() => null);

  const allowed = member && !member.user.bot && (
    member.roles.cache.has(MEMBER_ROLE_ID) ||
    rankPriority.some(id => member.roles.cache.has(id))
  );

  if (!allowed) {
    return res.status(403).json({
      error: 'Tu cuenta no tiene un rol de Blood Moon.'
    });
  }

  const content = typeof req.body?.content === 'string'
    ? req.body.content.trim()
    : '';

  if (!content || content.length > 8000) {
    return res.status(400).json({
      error: 'El mensaje está vacío o es demasiado largo.'
    });
  }

  const wait = WEBHOOK_COOLDOWN_MS - (
    Date.now() - (lastWebhookSend.get(member.id) || 0)
  );

  if (wait > 0) {
    return res.status(429).json({
      error: `Esperá ${Math.ceil(wait / 1000)} s antes de enviar otra vez.`
    });
  }

  lastWebhookSend.set(member.id, Date.now());

  const sender = publicMember(member);
  const safeName = sender.displayName.replace(/([\\*_~`|])/g, '\\$1');
  const footer = `-# Enviado desde el panel por ${safeName} · ${sender.rank}`;
  const parts = chunkMessage(`${content}\n${footer}`);

  try {
    await deliver(parts);

    return res.json({
      ok: true,
      messages: parts.length
    });
  } catch (err) {
    console.error('Envío a Discord:', err.message);

    return res.status(502).json({
      error: 'No se pudo enviar al canal. Revisá los permisos del bot en ese canal o DISCORD_WEBHOOK_URL.'
    });
  }
});

app.use((error, _req, res, _next) => {
  if (error?.message === 'Origen no autorizado por CORS.') {
    return res.status(403).json({
      error: error.message
    });
  }

  if (error?.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'El mensaje es demasiado largo.'
    });
  }

  console.error('API error:', error);

  return res.status(500).json({
    error: 'Error interno del servicio.'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`API Blood Moon escuchando en ${PORT}.`);
});

client.once(Events.ClientReady, async loggedInClient => {
  console.log(`Bot conectado como ${loggedInClient.user.tag}.`);

  try {
    activeGuild = await client.guilds.fetch(GUILD_ID);
    activeGuild = await activeGuild.fetch();

    ready = true;

    await syncMembers();

    console.log(`Servidor conectado: ${activeGuild.name}.`);
  } catch (error) {
    syncError = error.message;

    console.error(
      'No se pudo acceder al servidor; revisá GUILD_ID y la invitación del bot:',
      error
    );
  }
});

client.on(Events.GuildMemberAdd, member => {
  if (member.guild.id === GUILD_ID) syncMembers();
});

client.on(Events.GuildMemberRemove, member => {
  if (member.guild.id === GUILD_ID) syncMembers();
});

client.on(Events.GuildMemberUpdate, (_oldMember, newMember) => {
  if (newMember.guild.id === GUILD_ID) syncMembers();
});

client.on(Events.PresenceUpdate, (_oldPresence, newPresence) => {
  if (newPresence?.guild?.id === GUILD_ID) {
    lastSyncAt = new Date().toISOString();
  }
});

client.on(Events.Error, error => {
  console.error('Discord client error:', error);
});

client.login(TOKEN).catch(error => {
  syncError = error.message;

  console.error(
    'No se pudo iniciar sesión el bot; revisá DISCORD_TOKEN y los intents Server Members, Presence y Message Content en el Developer Portal:',
    error.message
  );
});
