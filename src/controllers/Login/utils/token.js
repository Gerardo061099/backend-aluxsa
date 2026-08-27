import jwt from "jsonwebtoken";

// En producción, usa variables de entorno (.env), nunca hardcodees secretos
const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET || "clave_secreta_access_dev";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "clave_secreta_refresh_dev";

const ACCESS_TOKEN_EXPIRES_IN = "15m"; // vida corta
const REFRESH_TOKEN_EXPIRES_IN = "7d"; // vida larga

export function generateAccessToken(payload) {
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
    expiresIn: ACCESS_TOKEN_EXPIRES_IN,
  });
}

export function generateRefreshToken(payload) {
  return jwt.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPIRES_IN,
  });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, ACCESS_TOKEN_SECRET);
}

export function verifyRefreshToken(token) {
  return jwt.verify(token, REFRESH_TOKEN_SECRET);
}
