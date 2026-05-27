# 04 - Conceptos clave del taller

## IAM

IAM significa Identity and Access Management.

Es el conjunto de procesos y herramientas que permiten gestionar identidades, autenticación, autorización y permisos de usuarios o aplicaciones.

## Realm

Un realm en Keycloak es un espacio aislado de configuración.

Cada realm tiene sus propios usuarios, roles, clientes, sesiones e identity providers.

En este taller se creó el realm:

```txt
semillero-realm
```

## Cliente

Un cliente representa una aplicación registrada dentro de Keycloak.

En este taller, la aplicación dummy fue registrada como:

```txt
hello-app
```

## Rol

Un rol representa permisos o responsabilidades dentro del sistema.

Roles creados:

```txt
user
admin
student
```

## Identity Provider

Un Identity Provider es un proveedor externo de identidad.

En este taller se configuró Google como proveedor externo para permitir login con cuentas de Google.

## OAuth 2.0

OAuth 2.0 es un protocolo de autorización.

Permite que una aplicación obtenga acceso limitado a recursos sin manejar directamente las credenciales del usuario.

## OpenID Connect

OpenID Connect es una capa de autenticación construida sobre OAuth 2.0.

Permite verificar la identidad del usuario y obtener información básica como nombre, correo o identificador.

## Authorization Code Flow

Es un flujo recomendado para aplicaciones web.

La aplicación redirige al usuario a Keycloak, Keycloak autentica al usuario y luego devuelve un código de autorización.

Después, la aplicación intercambia ese código por tokens.

## Tokens

En el flujo se manejan principalmente:

```txt
ID Token
Access Token
Refresh Token
```

El ID Token permite conocer información del usuario autenticado.

El Access Token se usa para acceder a recursos protegidos.

El Refresh Token permite renovar tokens sin pedir login nuevamente.