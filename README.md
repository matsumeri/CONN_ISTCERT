# Oracle Conn

Proyecto Node.js para probar conexion a Oracle usando variables de entorno.

## Configuracion

Las credenciales reales viven en `.env`, que esta ignorado por git. Para otro ambiente, copia `.env.example` a `.env` y ajusta los valores.

Variables esperadas:

- `DB_USER`
- `DB_PASSWORD`
- `DB_HOST`
- `DB_PORT`
- `DB_SERVICE`
- `ORACLE_CLIENT_LIB_DIR` opcional, pero necesario si la version de Oracle no soporta modo thin.

## Uso

```bash
npm install
npm start
```

El comando ejecuta `SELECT 1 AS STATUS FROM DUAL` para validar la conexion.

En esta maquina se configuro `.env` con `ORACLE_CLIENT_LIB_DIR` apuntando al cliente Oracle 11.2 local para soportar bases antiguas.
