# Taller Keycloak con autenticación externa y aplicación dummy

Autora: Carolina Mantilla
Fecha: Mayo 27, 2026

Este repositorio contiene el desarrollo del ejercicio práctico de Keycloak con autenticación externa usando Google y una aplicación dummy integrada mediante OpenID Connect y Authorization Code Flow.

## Objetivo

Implementar un entorno local de Keycloak con Docker, crear un realm personalizado, configurar un cliente y roles básicos, integrar autenticación externa con Google y registrar una aplicación web dummy que muestre el mensaje:

```txt
Hola Mundo, <usuario>
```

## Tecnologías utilizadas

- Docker
- Keycloak
- Google Cloud OAuth
- Node.js
- Express
- OpenID Connect
- OAuth 2.0 Authorization Code Flow

## Estructura del proyecto

```txt
.
├── app/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
│
├── docs/
│   ├── 01-keycloak.md
│   ├── 02-google-idp.md
│   ├── 03-app-dummy.md
│   └── 04-conceptos.md
│
├── keycloak/
│   └── docker-compose.yml
│
├── .gitignore
└── README.md
```

## 1. Levantar Keycloak

Entrar a la carpeta de Keycloak:

```bash
cd keycloak
```

Levantar el contenedor:

```bash
docker compose up -d
```

Keycloak queda disponible en:

```txt
http://127.0.0.1:8080
```

Panel de administración:

```txt
http://127.0.0.1:8080/admin
```

Credenciales locales de administrador:

```txt
Usuario: admin
Contraseña: admin
```

## 2. Configuración realizada en Keycloak

Se creó un realm distinto de `master`:

```txt
semillero-realm
```

Se crearon roles básicos:

```txt
user
admin
student
```

Se creó el cliente de la aplicación dummy:

```txt
hello-app
```

Con redirect URI:

```txt
http://localhost:3000/callback
```

## 3. Configuración de Google como Identity Provider

Se creó un cliente OAuth en Google Cloud Console y se configuró Google como proveedor externo de identidad en Keycloak.

Redirect URI usada para Google:

```txt
http://127.0.0.1:8080/realms/semillero-realm/broker/google/endpoint
```

También puede agregarse esta variante si Keycloak la muestra con `localhost`:

```txt
http://localhost:8080/realms/semillero-realm/broker/google/endpoint
```

## 4. Ejecutar la aplicación dummy

Entrar a la carpeta de la app:

```bash
cd app
```

Instalar dependencias:

```bash
npm install
```

Crear el archivo `.env` a partir del ejemplo:

```bash
cp .env.example .env
```

Configurar las variables necesarias en `.env`, especialmente el `CLIENT_SECRET` del cliente `hello-app`.

Ejecutar la app:

```bash
npm start
```

La aplicación queda disponible en:

```txt
http://localhost:3000
```

## 5. Flujo probado

El flujo validado fue:

```txt
App dummy → Keycloak → Google → Keycloak → App dummy
```

Después de autenticarse correctamente, la aplicación muestra:

```txt
Hola Mundo, <usuario>
```

## Notas de seguridad

El archivo `.env` no se sube al repositorio porque contiene secretos locales.

La carpeta `keycloak_data` tampoco se sube porque contiene datos locales persistidos de Keycloak.

Para compartir la configuración se incluye únicamente `.env.example`.