# 01 - Instalación local de Keycloak

## ¿Qué es Keycloak?

Keycloak es una herramienta open source de Identity and Access Management, también conocido como IAM.

Permite centralizar procesos de autenticación, autorización, manejo de usuarios, roles, sesiones e integración con proveedores externos como Google.

## Instalación usada

Para este taller se usó Docker con la imagen oficial:

```txt
quay.io/keycloak/keycloak:26.6.2
```

El modo de ejecución usado fue:

```txt
start-dev
```

Este modo es útil para pruebas locales y desarrollo.

## Persistencia

Se configuró un volumen local para persistir los datos de Keycloak:

```txt
./keycloak_data:/opt/keycloak/data
```

Esto permite conservar la configuración del realm, clientes, usuarios e identity providers aunque el contenedor se detenga.

## Archivo usado

La configuración de Docker se encuentra en:

```txt
keycloak/docker-compose.yml
```

## Acceso local

Keycloak queda disponible en:

```txt
http://127.0.0.1:8080
```

Panel de administración:

```txt
http://127.0.0.1:8080/admin
```

Credenciales locales:

```txt
Usuario: admin
Contraseña: admin
```