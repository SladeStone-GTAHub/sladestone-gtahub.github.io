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

const ORDERS_WEBHOOK_URL = (
    process.env.ORDERS_WEBHOOK_URL ||
    'https://discord.com/api/webhooks/1582623283986174102/T0nytLF6MYbKPA_pWco9zn0TI78Jz14VGOeII6ohqA5fts_jsmAbcvTlLaitgoW7QFcO'
).trim();

const FRONTEND_URL = (
    process.env.FRONTEND_URL ||
    'https://sladestone-gtahub.github.io/'
).replace(/\/?$/, '/');

const OAUTH_REDIRECT_URI =
    process.env.OAUTH_REDIRECT_URI ||
    'https://sladestone-gtahubgithubio-production.up.railway.app/auth/callback';

const CORS_ORIGINS = (
    process.env.CORS_ORIGINS ||
    'https://sladestone-gtahub.github.io'
)
    .split(',')
    .map(value => value.trim())
    .filter(Boolean);

const WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL || '';
const WEBHOOK_COOLDOWN_MS = 8000;

// Canal del que se leen las imágenes para la galería.
const GALLERY_CHANNEL_ID =
    process.env.DISCORD_CHANNEL_ID || '1553349962723762249';

// Canal al que se envían los reportes del panel.
const WEBHOOK_CHANNEL_ID =
    process.env.DISCORD_WEBHOOK_CHANNEL_ID || '1558167848705073204';

const DEFAULT_RANK_ROLE_MAP = {
    '1575268237090881716': 'LÍDER',
    '1575268321421434880': 'MANO DERECHA',
    '1578209418112278618': 'MIEMBRO',
    '1578209332472979627': 'JUNIOR',
    '1582597932983517347': 'RANGO_1',
    '1582598018534740029': 'RANGO_2'
};

// Roles autorizados para crear/editar/borrar pedidos.
const ORDER_MANAGER_ROLE_IDS = new Set([
    '1582597932983517347',
    '1582598018534740029'
]);

const VALID_TAGS = new Set([
    'no_urgente',
    'moderada',
    'urgente',
    'realizado'
]);

const TAG_LABELS = {
    no_urgente: 'No urgente',
    moderada: 'Urgencia moderada',
    urgente: 'Urgente',
    realizado: 'REALIZADO'
};

function parseRankRoleMap() {
    if (!process.env.RANK_ROLE_MAP) {
        return DEFAULT_RANK_ROLE_MAP;
    }

    try {
        const value = JSON.parse(process.env.RANK_ROLE_MAP);

        if (!value || Array.isArray(value) || typeof value !== 'object') {
            throw new Error('Expected JSON object');
        }

        return value;
    } catch (error) {
        console.error(
            'RANK_ROLE_MAP inválido; usando valores por defecto:',
            error.message
        );

        return DEFAULT_RANK_ROLE_MAP;
    }
}

const RANK_ROLE_MAP = parseRankRoleMap();
const rankPriority = Object.keys(RANK_ROLE_MAP);

if (!TOKEN) {
    console.error(
        'Falta DISCORD_TOKEN. Configuralo en Railway → Variables.'
    );

    process.exit(1);
}

if (!CLIENT_ID || !CLIENT_SECRET || !SESSION_SECRET) {
    console.error(
        'Faltan DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET o SESSION_SECRET en Railway → Variables.'
    );

    process.exit(1);
}

const app = express();

app.disable('x-powered-by');

app.use(cors({
    origin(origin, callback) {
        if (
            !origin ||
            CORS_ORIGINS.includes('*') ||
            CORS_ORIGINS.includes(origin)
        ) {
            return callback(null, true);
        }

        return callback(new Error('Origen no autorizado por CORS.'));
    },

    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],

    allowedHeaders: [
        'Accept',
        'Content-Type',
        'Authorization'
    ]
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
let ordersChannelIdCache = null;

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

function canManageOrders(member) {
    return [...ORDER_MANAGER_ROLE_IDS].some(
        roleId => member.roles.cache.has(roleId)
    );
}

function publicMember(member) {
    const user = member.user;
    const rank = memberRank(member);
    const roleIds = [...member.roles.cache.keys()];

    return {
        id: user.id,

        displayName:
            member.displayName ||
            user.globalName ||
            user.username,

        username: user.username,
        globalName: user.globalName || null,

        avatarUrl: user.displayAvatarURL({
            size: 128,
            extension: 'png'
        }),

        rank: rank.name,
        rankRoleId: rank.roleId,
        roleIds,

        canManageOrders: canManageOrders(member),

        status: [
            'online',
            'idle',
            'dnd',
            'offline'
        ].includes(member.presence?.status)
            ? member.presence.status
            : 'offline'
    };
}

function getMembers() {
    if (!activeGuild) {
        return [];
    }

    const members = [];

    for (const member of activeGuild.members.cache.values()) {
        const hasGeneralRole =
            member.roles.cache.has(MEMBER_ROLE_ID);

        const hasRankRole = rankPriority.some(
            id => member.roles.cache.has(id)
        );

        if (
            (!hasGeneralRole && !hasRankRole) ||
            member.user.bot
        ) {
            continue;
        }

        members.push(publicMember(member));
    }

    const statusOrder = {
        online: 0,
        idle: 1,
        dnd: 2,
        offline: 3
    };

    const rankOrder = new Map(
        rankPriority.map((id, index) => [
            RANK_ROLE_MAP[id],
            index
        ])
    );

    members.sort((a, b) =>
        statusOrder[a.status] - statusOrder[b.status] ||
        (rankOrder.get(a.rank) ?? 999) -
            (rankOrder.get(b.rank) ?? 999) ||
        a.displayName.localeCompare(b.displayName, 'es')
    );

    return members;
}

async function syncMembers() {
    if (!activeGuild || syncing) {
        return;
    }

    syncing = true;

    try {
        await activeGuild.members.fetch({
            withPresences: true
        });

        lastSyncAt = new Date().toISOString();
        syncError = null;

        console.log(
            `Sincronización completa: ${getMembers().length} miembros Blood Moon.`
        );
    } catch (error) {
        syncError = error.message;

        console.error(
            'Error sincronizando miembros:',
            error
        );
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
    if (!token || typeof token !== 'string') {
        return null;
    }

    const [payload, signature] = token.split('.');

    if (!payload || !signature) {
        return null;
    }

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

        if (
            !data.sub ||
            !data.exp ||
            data.exp < Math.floor(Date.now() / 1000)
        ) {
            return null;
        }

        return data;
    } catch {
        return null;
    }
}

function getBearerSession(req) {
    const token = String(
        req.headers.authorization || ''
    ).replace(/^Bearer\s+/i, '');

    return verifySession(token);
}

async function authorizePanelRequest(req) {
    const session = getBearerSession(req);

    if (!session) {
        return {
            ok: false,
            status: 401,
            error: 'Iniciá sesión con Discord para acceder al panel.'
        };
    }

    if (!activeGuild) {
        return {
            ok: false,
            status: 503,
            error: 'El bot todavía no está conectado al servidor de Blood Moon.'
        };
    }

    const member = await activeGuild.members
        .fetch(session.sub)
        .catch(() => null);

    if (!member || member.user.bot) {
        return {
            ok: false,
            status: 403,
            error: 'Tu cuenta no pertenece al servidor de Discord de Blood Moon.'
        };
    }

    if (!member.roles.cache.has(MEMBER_ROLE_ID)) {
        return {
            ok: false,
            status: 403,
            error: 'Necesitás tener como mínimo el rol Blood Moon para acceder al panel.'
        };
    }

    return {
        ok: true,
        member
    };
}

function redirectWithError(res, message) {
    return res.redirect(
        `${FRONTEND_URL}#auth_error=${encodeURIComponent(message)}`
    );
}

app.get('/', (_req, res) => {
    res.type('text').send(
        'Blood Moon Discord API activa. Rutas: /health, /api/members, /members, /api/images, /api/orders, /auth/discord, /auth/callback, /api/me, POST /api/webhook.'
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
        ordersWebhookConfigured: Boolean(ORDERS_WEBHOOK_URL),
        ordersChannelId: ordersChannelIdCache,
        memberCount: getMembers().length,
        galleryChannelId: GALLERY_CHANNEL_ID
    });
});

// ===== MIEMBROS =====

async function membersHandler(req, res) {
    res.set('Cache-Control', 'private, no-store');

    if (!ready || !activeGuild) {
        return res.status(503).json({
            ready: false,
            error: 'El bot todavía no terminó de conectarse con Discord.',
            members: []
        });
    }

    const access = await authorizePanelRequest(req);

    if (!access.ok) {
        return res.status(access.status).json({
            ready: false,
            error: access.error,
            members: []
        });
    }

    const members = getMembers();

    return res.json({
        ready: true,
        guildId: GUILD_ID,
        updatedAt: lastSyncAt,
        total: members.length,

        online: members.filter(
            member => member.status === 'online'
        ).length,

        members
    });
}

app.get('/api/members', membersHandler);
app.get('/members', membersHandler);

// ===== GALERÍA DE DISCORD =====

app.get('/api/images', async (req, res) => {
    res.set('Cache-Control', 'private, no-store');

    if (!ready || !activeGuild) {
        return res.status(503).json({
            ready: false,
            error: 'El bot todavía no terminó de conectarse con Discord.'
        });
    }

    const access = await authorizePanelRequest(req);

    if (!access.ok) {
        return res.status(access.status).json({
            error: access.error
        });
    }

    if (
        !client.options.intents.has(
            GatewayIntentBits.MessageContent
        )
    ) {
        return res.status(503).json({
            error: 'Message Content Intent no está habilitado en el código del bot.'
        });
    }

    const limitValue = Number.parseInt(
        String(req.query.limit || '60'),
        10
    );

    const limit = Number.isFinite(limitValue)
        ? Math.max(1, Math.min(100, limitValue))
        : 60;

    const before = req.query.before
        ? String(req.query.before)
        : null;

    if (before && !/^\d{17,20}$/.test(before)) {
        return res.status(400).json({
            error: 'El cursor de paginación no es válido.'
        });
    }

    try {
        const channel = await client.channels.fetch(
            GALLERY_CHANNEL_ID
        );

        if (
            !channel ||
            !channel.isTextBased() ||
            !channel.messages
        ) {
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

        const canView = permissions?.has(
            PermissionFlagsBits.ViewChannel
        );

        const canReadHistory = permissions?.has(
            PermissionFlagsBits.ReadMessageHistory
        );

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
            const mime = String(
                contentType || ''
            ).toLowerCase();

            return (
                mime.startsWith('image/') ||
                /\.(png|jpe?g|gif|webp|avif|bmp)$/i.test(
                    String(name || '')
                )
            );
        }

        function addImage(message, data) {
            const url = data.url;

            if (
                !url ||
                !/^https:\/\//i.test(url) ||
                seenUrls.has(url)
            ) {
                return;
            }

            seenUrls.add(url);

            images.push({
                id: `${message.id}-${images.length}`,
                url,
                filename: data.filename || 'Imagen de Discord',
                width: data.width || null,
                height: data.height || null,

                caption: String(
                    message.cleanContent || ''
                ).trim().slice(0, 220),

                createdAt:
                    message.createdAt?.toISOString() || null
            });
        }

        for (const message of messages.values()) {
            for (const attachment of message.attachments.values()) {
                if (
                    !isImageFile(
                        attachment.name,
                        attachment.contentType
                    )
                ) {
                    continue;
                }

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

        const oldestMessage = messages.size
            ? messages.last()
            : null;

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
        console.error(
            'Error cargando galería de Discord:',
            error
        );

        return res.status(502).json({
            error: 'No se pudieron leer las imágenes. Revisá el canal y los permisos del bot.'
        });
    }
});

// ===== PEDIDOS COMPARTIDOS POR WEBHOOK + CANAL DE DISCORD =====

const ORDER_ORG_PERCENT = 40;
const ORDER_MAX_AMOUNT = 999999999999;
const ORDER_MAX_MEMBERS = 12;

const ORDER_TOO_LONG_ERROR =
    'El pedido es demasiado largo para guardarlo en Discord. Acortá la descripción o quitá miembros.';

function formatOrderMoney(value) {
    return `$${Math.round(Number(value) || 0).toLocaleString('es-AR')}`;
}

function orderMoney(order) {
    const amount = Math.max(
        0,
        Math.round(Number(order.amount) || 0)
    );

    const org = Math.round(
        (amount * ORDER_ORG_PERCENT) / 100
    );

    const pool = amount - org;

    const count = Array.isArray(order.members)
        ? order.members.length
        : 0;

    const each = count
        ? Math.floor(pool / count)
        : 0;

    return {
        amount,
        org,
        pool,
        count,
        each
    };
}

function cleanMemberName(value) {
    return String(value ?? '')
        .replace(/[\u0000-\u001f\u007f]/g, ' ')
        .trim()
        .slice(0, 24) || 'Miembro';
}

function cleanOrderMembers(value) {
    if (!Array.isArray(value)) {
        return [];
    }

    const seen = new Set();
    const members = [];

    for (const item of value) {
        const id = String(item?.id ?? '').trim();

        if (
            !/^\d{15,22}$/.test(id) ||
            seen.has(id)
        ) {
            continue;
        }

        const guildMember = activeGuild?.members?.cache?.get(id);

        if (guildMember?.user?.bot) {
            continue;
        }

        seen.add(id);

        members.push({
            id,
            name: cleanMemberName(
                guildMember?.displayName || item?.name
            )
        });

        if (members.length >= ORDER_MAX_MEMBERS) {
            break;
        }
    }

    return members;
}

function parseOrderMembers(value) {
    if (!Array.isArray(value)) {
        return [];
    }

    return value
        .map(item =>
            Array.isArray(item)
                ? { id: item[0], name: item[1] }
                : item
        )
        .map(item => ({
            id: String(item?.id ?? '').trim(),
            name: cleanMemberName(item?.name)
        }))
        .filter(item => /^\d{15,22}$/.test(item.id))
        .slice(0, ORDER_MAX_MEMBERS);
}

function cleanOrderPayload(body, existing = null) {
    const has = key =>
        body && Object.prototype.hasOwnProperty.call(body, key);

    const titleSource = has('title')
        ? body.title
        : existing?.title;

    const descriptionSource = has('description')
        ? body.description
        : existing?.description;

    const tagSource = has('tag')
        ? body.tag
        : (existing?.tag ?? 'no_urgente');

    const amountSource = has('amount')
        ? body.amount
        : (existing?.amount ?? 0);

    const title = typeof titleSource === 'string'
        ? titleSource.trim().slice(0, 80)
        : '';

    const description = typeof descriptionSource === 'string'
        ? descriptionSource.trim().slice(0, 1000)
        : '';

    const tag = typeof tagSource === 'string'
        ? tagSource.trim()
        : 'no_urgente';

    const amount =
        amountSource === '' || amountSource === null
            ? 0
            : Number(amountSource);

    if (!title) {
        return {
            ok: false,
            error: 'El título es obligatorio.'
        };
    }

    if (!VALID_TAGS.has(tag)) {
        return {
            ok: false,
            error: 'La etiqueta seleccionada no es válida.'
        };
    }

    if (
        !Number.isFinite(amount) ||
        amount < 0 ||
        amount > ORDER_MAX_AMOUNT
    ) {
        return {
            ok: false,
            error: 'El monto no es válido.'
        };
    }

    const members = has('members')
        ? cleanOrderMembers(body.members)
        : (existing?.members || []);

    return {
        ok: true,

        value: {
            title,
            description,
            tag,
            amount: Math.round(amount),
            members
        }
    };
}

function formatOrderDiscordContent(order) {
    const label = TAG_LABELS[order.tag] || 'No urgente';

    const escapeMd = value =>
        String(value).replace(/([\\*_~`|])/g, '\\$1');

    const money = orderMoney(order);

    const members = Array.isArray(order.members)
        ? order.members
        : [];

    const jsonPayload = JSON.stringify({
        __bm_order: 1,
        id: order.id,
        title: order.title,
        description: order.description,
        tag: order.tag,
        amount: money.amount,
        members: members.map(member => [
            member.id,
            member.name
        ]),
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
        createdBy: order.createdBy,
        updatedBy: order.updatedBy
    });

    const fence = `\`\`\`json\n${jsonPayload}\n\`\`\``;

    const lines = [
        `📋 **${escapeMd(order.title)}** · \`${label}\``
    ];

    if (money.amount > 0) {
        lines.push(
            `💰 **Total:** ${formatOrderMoney(money.amount)} · 🏢 **Organización ${ORDER_ORG_PERCENT}%:** ${formatOrderMoney(money.org)} · 👥 **Miembros ${100 - ORDER_ORG_PERCENT}%:** ${formatOrderMoney(money.pool)}`
        );
    }

    if (members.length) {
        lines.push(
            `👥 ${members.map(member => escapeMd(member.name)).join(', ')}${money.each ? ` → **${formatOrderMoney(money.each)}** c/u` : ''}`
        );
    }

    if (order.description) {
        lines.push(order.description);
    }

    lines.push(
        `-# Creado por ${order.createdBy?.name || 'Miembro'}`
    );

    // El bloque JSON nunca se recorta: si no entra en el límite de Discord, se rechaza el pedido.
    const room = 1990 - fence.length - 1;

    if (room < 160) {
        return null;
    }

    let head = lines.join('\n');

    if (head.length > room) {
        head = `${head.slice(0, room - 1)}…`;
    }

    return `${head}\n${fence}`;
}

function parseOrderFromMessage(message) {
    const raw = String(message.content || '');

    const match = raw.match(
        /```json\s*([\s\S]*?)\s*```/i
    );

    if (!match) {
        return null;
    }

    try {
        const parsed = JSON.parse(match[1]);

        if (
            !parsed ||
            parsed.__bm_order !== 1 ||
            !parsed.id ||
            !parsed.title
        ) {
            return null;
        }

        const tag = VALID_TAGS.has(parsed.tag)
            ? parsed.tag
            : 'no_urgente';

        return {
            id: String(parsed.id),
            messageId: message.id,

            title: String(parsed.title).slice(0, 80),

            description: String(
                parsed.description || ''
            ).slice(0, 1000),

            tag,

            amount: Math.max(
                0,
                Math.round(Number(parsed.amount) || 0)
            ),

            members: parseOrderMembers(parsed.members),

            createdAt:
                parsed.createdAt ||
                message.createdAt?.toISOString() ||
                new Date().toISOString(),

            updatedAt:
                parsed.updatedAt ||
                parsed.createdAt ||
                message.createdAt?.toISOString() ||
                new Date().toISOString(),

            createdBy:
                parsed.createdBy ||
                { id: '', name: 'Miembro' },

            updatedBy:
                parsed.updatedBy ||
                parsed.createdBy ||
                { id: '', name: 'Miembro' }
        };
    } catch {
        return null;
    }
}

async function resolveOrdersChannel() {
    if (!ORDERS_WEBHOOK_URL) {
        throw new Error(
            'No está configurado el webhook de pedidos.'
        );
    }

    if (ordersChannelIdCache) {
        const cached = await client.channels
            .fetch(ordersChannelIdCache)
            .catch(() => null);

        if (cached?.isTextBased() && cached.messages) {
            return cached;
        }

        ordersChannelIdCache = null;
    }

    const webhookUrlObj = new URL(ORDERS_WEBHOOK_URL);

    const webhookResponse = await fetch(
        webhookUrlObj.toString(),
        {
            method: 'GET',
            headers: {
                Accept: 'application/json'
            }
        }
    );

    if (!webhookResponse.ok) {
        throw new Error(
            `No se pudo consultar el webhook (${webhookResponse.status}).`
        );
    }

    const webhookInfo = await webhookResponse.json();

    if (!webhookInfo?.channel_id) {
        throw new Error(
            'El webhook no devolvió un channel_id válido.'
        );
    }

    const channel = await client.channels.fetch(
        String(webhookInfo.channel_id)
    );

    if (
        !channel ||
        !channel.isTextBased() ||
        !channel.messages
    ) {
        throw new Error(
            'No se pudo acceder al canal del webhook desde el bot.'
        );
    }

    const perms = channel.permissionsFor(client.user);

    if (
        !perms?.has(PermissionFlagsBits.ViewChannel) ||
        !perms?.has(PermissionFlagsBits.ReadMessageHistory)
    ) {
        throw new Error(
            'Al bot le faltan permisos Ver canal o Leer historial en el canal de pedidos.'
        );
    }

    ordersChannelIdCache = channel.id;

    return channel;
}

async function fetchAllOrdersFromChannel() {
    const channel = await resolveOrdersChannel();

    const messages = await channel.messages.fetch({
        limit: 100
    });

    const orders = [];

    for (const msg of messages.values()) {
        const order = parseOrderFromMessage(msg);

        if (order) {
            orders.push(order);
        }
    }

    return {
        channel,
        orders
    };
}

async function ordersGuard(req, res, requireManager = false) {
    res.set('Cache-Control', 'private, no-store');

    if (!ready || !activeGuild) {
        res.status(503).json({
            error: 'El bot todavía no está conectado al servidor de Blood Moon.'
        });

        return null;
    }

    if (
        !client.options.intents.has(
            GatewayIntentBits.MessageContent
        )
    ) {
        res.status(503).json({
            error: 'Message Content Intent debe estar activado para leer los pedidos.'
        });

        return null;
    }

    const access = await authorizePanelRequest(req);

    if (!access.ok) {
        res.status(access.status).json({
            error: access.error
        });

        return null;
    }

    const manage = canManageOrders(access.member);

    if (requireManager && !manage) {
        res.status(403).json({
            error: 'Tu rango no tiene permiso para modificar pedidos.'
        });

        return null;
    }

    return {
        member: access.member,
        canManage: manage
    };
}

app.get('/api/orders', async (req, res) => {
    const auth = await ordersGuard(req, res, false);

    if (!auth) {
        return;
    }

    try {
        const { orders } = await fetchAllOrdersFromChannel();

        return res.json({
            ok: true,
            canManageOrders: auth.canManage,

            orders: orders.map(
                ({ messageId, ...rest }) => rest
            )
        });
    } catch (error) {
        console.error(
            'Error leyendo pedidos desde Discord:',
            error
        );

        return res.status(502).json({
            error:
                error.message ||
                'No se pudieron leer los pedidos desde Discord.'
        });
    }
});

app.post(
    '/api/orders',
    express.json({ limit: '16kb' }),
    async (req, res) => {
        const auth = await ordersGuard(req, res, true);

        if (!auth) {
            return;
        }

        const cleaned = cleanOrderPayload(req.body);

        if (!cleaned.ok) {
            return res.status(400).json({
                error: cleaned.error
            });
        }

        const now = new Date().toISOString();

        const actor = {
            id: auth.member.id,
            name:
                auth.member.displayName ||
                auth.member.user.username
        };

        const order = {
            id: crypto.randomUUID(),
            title: cleaned.value.title,
            description: cleaned.value.description,
            tag: cleaned.value.tag,
            amount: cleaned.value.amount,
            members: cleaned.value.members,
            createdAt: now,
            updatedAt: now,
            createdBy: actor,
            updatedBy: actor
        };

        const discordContent =
            formatOrderDiscordContent(order);

        if (!discordContent) {
            return res.status(400).json({
                error: ORDER_TOO_LONG_ERROR
            });
        }

        try {
            const url = new URL(ORDERS_WEBHOOK_URL);

            url.searchParams.set('wait', 'true');

            const response = await fetch(url.toString(), {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    content: discordContent,
                    username: 'Blood Moon · Pedidos',
                    allowed_mentions: {
                        parse: []
                    }
                })
            });

            if (!response.ok) {
                throw new Error(
                    `El webhook respondió ${response.status}`
                );
            }

            const createdMsg = await response.json();

            if (createdMsg?.channel_id) {
                ordersChannelIdCache = String(
                    createdMsg.channel_id
                );
            }

            return res.status(201).json({
                ok: true,
                order
            });
        } catch (error) {
            console.error(
                'Error subiendo pedido por webhook:',
                error
            );

            return res.status(502).json({
                error:
                    error.message ||
                    'No se pudo enviar el pedido al webhook de Discord.'
            });
        }
    }
);

app.patch(
    '/api/orders/:id',
    express.json({ limit: '16kb' }),
    async (req, res) => {
        const auth = await ordersGuard(req, res, true);

        if (!auth) {
            return;
        }

        try {
            const { channel, orders } =
                await fetchAllOrdersFromChannel();

            const existing = orders.find(
                item => item.id === req.params.id
            );

            if (!existing) {
                return res.status(404).json({
                    error: 'No se encontró el pedido en Discord.'
                });
            }

            const cleaned = cleanOrderPayload(
                req.body,
                existing
            );

            if (!cleaned.ok) {
                return res.status(400).json({
                    error: cleaned.error
                });
            }

            const message = await channel.messages
                .fetch(existing.messageId)
                .catch(() => null);

            if (!message) {
                return res.status(404).json({
                    error: 'El mensaje del pedido ya no existe en Discord.'
                });
            }

            const updated = {
                id: existing.id,
                ...cleaned.value,
                createdAt: existing.createdAt,
                updatedAt: new Date().toISOString(),
                createdBy: existing.createdBy,

                updatedBy: {
                    id: auth.member.id,
                    name:
                        auth.member.displayName ||
                        auth.member.user.username
                }
            };

            const content =
                formatOrderDiscordContent(updated);

            if (!content) {
                return res.status(400).json({
                    error: ORDER_TOO_LONG_ERROR
                });
            }

            await message.edit({
                content,
                allowedMentions: {
                    parse: []
                }
            });

            return res.json({
                ok: true,
                order: updated
            });
        } catch (error) {
            console.error(
                'Error editando pedido en Discord:',
                error
            );

            return res.status(502).json({
                error:
                    error.message ||
                    'No se pudo editar el pedido en Discord.'
            });
        }
    }
);

app.delete('/api/orders/:id', async (req, res) => {
    const auth = await ordersGuard(req, res, true);

    if (!auth) {
        return;
    }

    try {
        const { channel, orders } =
            await fetchAllOrdersFromChannel();

        const existing = orders.find(
            item => item.id === req.params.id
        );

        if (!existing) {
            return res.status(404).json({
                error: 'No se encontró el pedido en Discord.'
            });
        }

        const message = await channel.messages
            .fetch(existing.messageId)
            .catch(() => null);

        if (message) {
            await message.delete();
        }

        return res.json({
            ok: true,
            deletedId: req.params.id
        });
    } catch (error) {
        console.error(
            'Error borrando pedido en Discord:',
            error
        );

        return res.status(502).json({
            error:
                error.message ||
                'No se pudo borrar el pedido de Discord.'
        });
    }
});

// ===== LOGIN CON DISCORD =====

app.get('/auth/discord', (_req, res) => {
    const state = crypto.randomBytes(24).toString('hex');

    oauthStates.set(
        state,
        Date.now() + 10 * 60 * 1000
    );

    const params = new URLSearchParams({
        client_id: CLIENT_ID,
        redirect_uri: OAUTH_REDIRECT_URI,
        response_type: 'code',
        scope: 'identify',
        state
    });

    res.redirect(
        `https://discord.com/oauth2/authorize?${params.toString()}`
    );
});

app.get('/auth/callback', async (req, res) => {
    const {
        code,
        state,
        error
    } = req.query;

    if (error) {
        return redirectWithError(
            res,
            'Discord canceló el inicio de sesión.'
        );
    }

    const expiresAt = oauthStates.get(state);

    oauthStates.delete(state);

    if (
        !code ||
        !state ||
        !expiresAt ||
        expiresAt < Date.now()
    ) {
        return redirectWithError(
            res,
            'La autorización venció. Volvé a intentarlo.'
        );
    }

    try {
        const tokenResponse = await fetch(
            'https://discord.com/api/oauth2/token',
            {
                method: 'POST',

                headers: {
                    'Content-Type':
                        'application/x-www-form-urlencoded'
                },

                body: new URLSearchParams({
                    client_id: CLIENT_ID,
                    client_secret: CLIENT_SECRET,
                    grant_type: 'authorization_code',
                    code: String(code),
                    redirect_uri: OAUTH_REDIRECT_URI
                })
            }
        );

        const tokenData = await tokenResponse.json();

        if (
            !tokenResponse.ok ||
            !tokenData.access_token
        ) {
            throw new Error(
                'Discord no pudo validar la autorización.'
            );
        }

        const userResponse = await fetch(
            'https://discord.com/api/users/@me',
            {
                headers: {
                    Authorization:
                        `Bearer ${tokenData.access_token}`
                }
            }
        );

        const user = await userResponse.json();

        if (!userResponse.ok || !user.id) {
            throw new Error(
                'No se pudo obtener tu cuenta de Discord.'
            );
        }

        if (!activeGuild) {
            throw new Error(
                'El bot todavía no está conectado al servidor.'
            );
        }

        const member = await activeGuild.members
            .fetch(user.id)
            .catch(() => null);

        if (!member || member.user.bot) {
            throw new Error(
                'Tu cuenta no pertenece al servidor de Blood Moon.'
            );
        }

        if (!member.roles.cache.has(MEMBER_ROLE_ID)) {
            throw new Error(
                'Necesitás tener como mínimo el rol Blood Moon para ingresar al panel.'
            );
        }

        const session = signSession(user.id);

        return res.redirect(
            `${FRONTEND_URL}#discord_token=${encodeURIComponent(session)}`
        );
    } catch (err) {
        console.error(
            'Discord OAuth callback:',
            err.message
        );

        return redirectWithError(
            res,
            err.message ||
                'No se pudo iniciar sesión con Discord.'
        );
    }
});

// ===== VALIDACIÓN DE SESIÓN =====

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
        const member = await activeGuild.members
            .fetch(session.sub)
            .catch(() => null);

        if (!member || member.user.bot) {
            return res.status(403).json({
                error: 'Ya no pertenecés al servidor de Blood Moon.'
            });
        }

        if (!member.roles.cache.has(MEMBER_ROLE_ID)) {
            return res.status(403).json({
                error: 'Necesitás tener como mínimo el rol Blood Moon para acceder al panel.'
            });
        }

        return res.json({
            user: publicMember(member)
        });
    } catch (err) {
        console.error(
            'Error validando sesión:',
            err.message
        );

        return res.status(500).json({
            error: 'No se pudo validar tu sesión.'
        });
    }
});

// ===== ENVÍOS A DISCORD =====

function chunkMessage(text, max = 1900) {
    const chunks = [];
    let current = '';

    for (const line of text.split('\n')) {
        if (
            current &&
            current.length + line.length + 1 > max
        ) {
            chunks.push(current);
            current = '';
        }

        current = current
            ? `${current}\n${line}`
            : line;

        while (current.length > max) {
            chunks.push(current.slice(0, max));
            current = current.slice(max);
        }
    }

    if (current) {
        chunks.push(current);
    }

    return chunks;
}

async function deliver(parts) {
    let sent = 0;

    try {
        const channel = await client.channels.fetch(
            WEBHOOK_CHANNEL_ID
        );

        if (!channel?.isTextBased()) {
            throw new Error('El canal no es de texto.');
        }

        for (const part of parts) {
            await channel.send({
                content: part,
                allowedMentions: {
                    parse: []
                }
            });

            sent++;
        }

        return;
    } catch (error) {
        console.error(
            'Envío por el canal:',
            error.message
        );

        if (sent > 0 || !WEBHOOK_URL) {
            throw error;
        }
    }
}
