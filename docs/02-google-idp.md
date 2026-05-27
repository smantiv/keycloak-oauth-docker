# 02 - Configuración de Google como Identity Provider

## Objetivo

Integrar Google como proveedor externo de autenticación en Keycloak.

Esto permite que un usuario pueda iniciar sesión usando su cuenta de Google y que Keycloak actúe como intermediario entre Google y la aplicación.

## Pasos realizados

1. Se creó un proyecto en Google Cloud Console.
2. Se configuró la pantalla de consentimiento OAuth.
3. Se creó un cliente OAuth de tipo Web Application.
4. Se obtuvo un Client ID y un Client Secret.
5. Se registró Google como Identity Provider dentro del realm `semillero-realm`.

## Redirect URI configurada

La URI usada para conectar Google con Keycloak fue:

```txt
http://127.0.0.1:8080/realms/semillero-realm/broker/google/endpoint
```

También se puede agregar esta variante si Keycloak la muestra con `localhost`:

```txt
http://localhost:8080/realms/semillero-realm/broker/google/endpoint
```

## Resultado

Al entrar a la aplicación dummy y seleccionar iniciar sesión, Keycloak muestra la opción de autenticación con Google.

El flujo probado fue:

```txt
App dummy → Keycloak → Google → Keycloak → App dummy
```

Después del login, la aplicación muestra:

```txt
Hola Mundo, <usuario>
```