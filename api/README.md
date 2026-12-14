# Blood Moon Discord API

Esta carpeta se despliega en Railway desde el mismo repositorio público que contiene `index.html`.

## Railway
1. En el servicio Railway existente, abrí Settings → Build → Root Directory y escribí `/api`.
2. Dejá que Railway detecte Node.js y use `npm start`.
3. En Variables configurá `DISCORD_TOKEN` (secreto), `GUILD_ID`, `MEMBER_ROLE_ID`, `RANK_ROLE_MAP` y `CORS_ORIGINS`.
4. Redeploy.

Variables:
- `DISCORD_TOKEN`: token privado del bot, solo en Railway.
- `GUILD_ID=1553349960899235972`
- `MEMBER_ROLE_ID=1558166193909538947`
- `RANK_ROLE_MAP={"1575268237090881716":"LÍDER","1575268321421434880":"MANO DERECHA","1578209418112278618":"MIEMBRO","1578209332472979627":"JUNIOR"}`
- `CORS_ORIGINS=https://sladestone-gtahub.github.io`

En Discord Developer Portal deben estar activos Server Members Intent y Presence Intent. El bot debe estar en el servidor.

## Rutas
- `/` estado del servicio
- `/health` estado del bot
- `/api/members` lista de miembros
- `/members` alias de la lista

La API expone datos básicos de miembros y presencia públicamente. CORS no es autenticación; agregar OAuth2 antes de tratar los datos como privados.
