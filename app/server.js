require("dotenv").config();

const express = require("express");
const session = require("express-session");
const axios = require("axios");
const crypto = require("crypto");
const qs = require("querystring");

const app = express();

const {
  PORT,
  KEYCLOAK_BASE_URL,
  KEYCLOAK_REALM,
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI,
  SESSION_SECRET,
} = process.env;

const realmUrl = `${KEYCLOAK_BASE_URL}/realms/${KEYCLOAK_REALM}`;
const authUrl = `${realmUrl}/protocol/openid-connect/auth`;
const tokenUrl = `${realmUrl}/protocol/openid-connect/token`;
const logoutUrl = `${realmUrl}/protocol/openid-connect/logout`;

app.use(
  session({
    secret: SESSION_SECRET || "dev-secret",
    resave: false,
    saveUninitialized: true,
  })
);

function decodeJwt(token) {
  const payload = token.split(".")[1];
  const decoded = Buffer.from(payload, "base64url").toString("utf8");
  return JSON.parse(decoded);
}

app.get("/", (req, res) => {
  if (!req.session.user) {
    return res.send(`
      <html>
        <head>
          <title>Keycloak Dummy App</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              background: #111;
              color: #f5f5f5;
              display: flex;
              justify-content: center;
              align-items: center;
              height: 100vh;
              margin: 0;
            }
            .card {
              background: #1f1f1f;
              padding: 40px;
              border-radius: 16px;
              text-align: center;
              box-shadow: 0 0 20px rgba(0,0,0,0.4);
            }
            a {
              display: inline-block;
              margin-top: 20px;
              padding: 12px 20px;
              background: #7c3aed;
              color: white;
              text-decoration: none;
              border-radius: 8px;
            }
          </style>
        </head>
        <body>
          <div class="card">
            <h1>Keycloak Dummy App</h1>
            <p>Aplicación de prueba con Authorization Code Flow.</p>
            <a href="/login">Iniciar sesión con Keycloak</a>
          </div>
        </body>
      </html>
    `);
  }

  const user = req.session.user;
  const name = user.name || user.preferred_username || user.email || "usuario";

  res.send(`
    <html>
      <head>
        <title>Hola Mundo</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #111;
            color: #f5f5f5;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }
          .card {
            background: #1f1f1f;
            padding: 40px;
            border-radius: 16px;
            text-align: center;
            box-shadow: 0 0 20px rgba(0,0,0,0.4);
          }
          a {
            display: inline-block;
            margin-top: 20px;
            color: #c4b5fd;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>Hola Mundo, ${name}</h1>
          <p>Autenticación realizada correctamente con Keycloak.</p>
          <p><strong>Usuario:</strong> ${user.preferred_username || "N/A"}</p>
          <p><strong>Email:</strong> ${user.email || "N/A"}</p>
          <a href="/logout">Cerrar sesión</a>
        </div>
      </body>
    </html>
  `);
});

app.get("/login", (req, res) => {
  const state = crypto.randomBytes(16).toString("hex");
  req.session.oauthState = state;

  const params = qs.stringify({
    client_id: CLIENT_ID,
    response_type: "code",
    scope: "openid profile email",
    redirect_uri: REDIRECT_URI,
    state,
  });

  res.redirect(`${authUrl}?${params}`);
});

app.get("/callback", async (req, res) => {
  const { code, state } = req.query;

  if (!code) {
    return res.status(400).send("No se recibió código de autorización.");
  }

  if (state !== req.session.oauthState) {
    return res.status(400).send("Estado OAuth inválido.");
  }

  try {
    const response = await axios.post(
      tokenUrl,
      qs.stringify({
        grant_type: "authorization_code",
        code,
        redirect_uri: REDIRECT_URI,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        auth: {
          username: CLIENT_ID,
          password: CLIENT_SECRET,
        },
      }
    );

    const tokens = response.data;
    const userInfo = decodeJwt(tokens.id_token);

    req.session.user = userInfo;
    req.session.tokens = tokens;

    res.redirect("/");
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).send("Error intercambiando el código por tokens.");
  }
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    const params = qs.stringify({
      client_id: CLIENT_ID,
      post_logout_redirect_uri: "http://localhost:3000",
    });

    res.redirect(`${logoutUrl}?${params}`);
  });
});

app.listen(PORT || 3000, () => {
  console.log(`App dummy corriendo en http://localhost:${PORT || 3000}`);
});

