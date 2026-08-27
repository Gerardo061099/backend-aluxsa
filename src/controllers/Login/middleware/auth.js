import { verifyAccessToken } from "../utils/token.js";

/**
 * Middleware de autenticación.
 * Espera el cookie: accessToken
 */
function authenticateToken(req, res, next) {
  const token = req.cookies?.accessToken;
  if (!token) {
    return res.render("login", { error: "Token no proporcionado" });
  }
  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded; // disponible en los siguientes handlers
    next();
  } catch (err) {
    console.log(err);
    if (err.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ error: "Token expirado", code: "TOKEN_EXPIRED" });
    }
    return res.status(403).json({ error: "Token inválido" });
  }
}

export default authenticateToken;
