'use strict';

const express = require('express');
const cors = require('cors');
const { Client, GatewayIntentBits, Events } = require('discord.js');

const PORT = Number(process.env.PORT || 3000);
const TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = process.env.GUILD_ID || '1553349960899235972';
const MEMBER_ROLE_ID = process.env.MEMBER_ROLE_ID || '1558166193909538947';
const CORS_ORIGINS = (process.env.CORS_ORIGINS || 'https://sladestone-gtahub.github.io').split(',').map(v => v.trim()).filter(Boolean);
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
    if (!value || Array.isArray(value) || typeof value !== 'object') throw new Error('Expected JSON object');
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

const app = express();
app.disable('x-powered-by');
app.use(cors({
  origin(origin, callback) {
    if (!origin || CORS_ORIGINS.includes('*') || CORS_ORIGINS.includes(origin)) return callback(null, true);
    return callback(new Error('Origen no autorizado por CORS.'));
  },
  methods: ['GET', 'OPTIONS'],
  allowedHeaders: ['Accept', 'Content-Type']
}));

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildPresences] });
let activeGuild = null;
let ready = false;
let lastSyncAt = null;
let syncError = null;
let syncing = false;

function memberRank(member) {
  for (const roleId of rankPriority) if (member.roles.cache.has(roleId)) return { name: RANK_ROLE_MAP[roleId], roleId };
  return { name: 'SIN RANGO', roleId: null };
}
function publicMember(member) {
  const user = member.user;
  const rank = memberRank(member);
  return {
    id: user.id,
    displayName: member.displayName || user.globalName || user.username,
    username: user.username,
    globalName: user.globalName || null,
    avatarUrl: user.displayAvatarURL({ size: 128, extension: 'png' }),
    rank: rank.name,
    rankRoleId: rank.roleId,
    status: ['online', 'idle', 'dnd', 'offline'].includes(member.presence?.status) ? member.presence.status : 'offline'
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
  const statusOrder = { online: 0, idle: 1, dnd: 2, offline: 3 };
  const rankOrder = new Map(rankPriority.map((id, i) => [RANK_ROLE_MAP[id], i]));
  members.sort((a, b) => statusOrder[a.status] - statusOrder[b.status] || (rankOrder.get(a.rank) ?? 999) - (rankOrder.get(b.rank) ?? 999) || a.displayName.localeCompare(b.displayName, 'es'));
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
  } finally { syncing = false; }
}

app.get('/', (_req, res) => res.type('text').send('Blood Moon Discord API activa. Rutas: /health, /api/members, /members.'));
app.get('/health', (_req, res) => res.set('Cache-Control', 'no-store').json({ ok: true, discordReady: ready, guildLoaded: Boolean(activeGuild), lastSyncAt, syncError, memberCount: getMembers().length }));
function membersHandler(_req, res) {
  res.set('Cache-Control', 'no-store');
  if (!ready || !activeGuild) return res.status(503).json({ ready: false, error: 'El bot todavía no terminó de conectarse con Discord.', members: [] });
  const members = getMembers();
  return res.json({ ready: true, guildId: GUILD_ID, updatedAt: lastSyncAt, total: members.length, online: members.filter(m => m.status === 'online').length, members });
}
app.get('/api/members', membersHandler);
app.get('/members', membersHandler);
app.use((error, _req, res, _next) => {
  if (error?.message === 'Origen no autorizado por CORS.') return res.status(403).json({ error: error.message });
  console.error('API error:', error);
  return res.status(500).json({ error: 'Error interno del servicio.' });
});
app.listen(PORT, '0.0.0.0', () => console.log(`API Blood Moon escuchando en ${PORT}.`));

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
    console.error('No se pudo acceder al servidor; revisá GUILD_ID y la invitación del bot:', error);
  }
});
client.on(Events.GuildMemberAdd, member => { if (member.guild.id === GUILD_ID) syncMembers(); });
client.on(Events.GuildMemberRemove, member => { if (member.guild.id === GUILD_ID) syncMembers(); });
client.on(Events.GuildMemberUpdate, (_oldMember, newMember) => { if (newMember.guild.id === GUILD_ID) syncMembers(); });
client.on(Events.PresenceUpdate, (_oldPresence, newPresence) => { if (newPresence?.guild?.id === GUILD_ID) lastSyncAt = new Date().toISOString(); });
client.on(Events.Error, error => console.error('Discord client error:', error));
client.login(TOKEN).catch(error => { console.error('No se pudo iniciar sesión en Discord. Revisá DISCORD_TOKEN:', error.message); process.exit(1); });
process.on('SIGTERM', () => { console.log('Cerrando servicio...'); ready = false; client.destroy(); });
