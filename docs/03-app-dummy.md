# 03 - Aplicación dummy Hola Mundo

## Objetivo

Crear una aplicación web sencilla que se autentique mediante Keycloak y muestre un mensaje personalizado al usuario autenticado.

## Tecnología usada

La aplicación fue desarrollada con:

```txt
Node.js
Express
express-session
axios
dotenv
```

## Ubicación del código

El código fuente se encuentra en:

```txt
app/
```

Archivo principal:

```txt
app/server.js
```

## Funcionamiento

La aplicación expone una página inicial en:

```txt
http://localhost:3000
```

Si el usuario no está autenticado, se muestra un botón para iniciar sesión con Keycloak.

Al hacer clic, la aplicación redirige al usuario al login de Keycloak usando Authorization Code Flow.

Después de autenticarse, Keycloak devuelve un código de autorización a:

```txt
http://localhost:3000/callback
```

La aplicación intercambia ese código por tokens y obtiene la información del usuario autenticado.

## Mensaje final

Cuando el login funciona correctamente, la aplicación muestra:

```txt
Hola Mundo, <usuario>
```

Ejemplo probado:

```txt
Hola Mundo, Test User
```

También se probó el login usando Google como proveedor externo de identidad.