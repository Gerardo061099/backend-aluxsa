import { Router } from "express";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/token.js";
import bcrypt from "bcrypt";
import { getDataUsers } from "../../users/usersData.controller.js";
const router = Router();

// Simulación de almacenamiento de refresh tokens válidos (usa Redis/DB en producción)
const refreshTokensValidos = new Set();

// --- LOGIN ---
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // Aquí deberías validar contra tu base de datos real
  const usuario = await validarCredenciales(email, password);
  if (!usuario) {
    return res.status(401).json({ error: "Credenciales inválidas" });
  }

  const payload = {
    id: usuario.id,
    email: usuario.mail,
    nombre: usuario.Nombre,
    apellidos: usuario.Apellidos,
  };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  refreshTokensValidos.add(refreshToken);
  //

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000, // 15 minutos
  });
  // El refresh token se envía como cookie httpOnly (más seguro que localStorage)
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 días
  });

  res.json({ accessToken, success: true, message: "Login exitoso" });
});

// --- REFRESH: obtener un nuevo access token ---
router.post("/refresh", (req, res) => {
  const refreshToken = req.cookies?.refreshToken || req.body.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({ error: "Refresh token no proporcionado" });
  }

  if (!refreshTokensValidos.has(refreshToken)) {
    return res.status(403).json({ error: "Refresh token inválido o revocado" });
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const nuevoAccessToken = generateAccessToken({
      id: decoded.id,
      username: decoded.username,
      rol: decoded.rol,
    });

    res.json({ accessToken: nuevoAccessToken });
  } catch (err) {
    refreshTokensValidos.delete(refreshToken);
    return res.status(403).json({ error: "Refresh token expirado o inválido" });
  }
});

// --- LOGOUT: revocar el refresh token ---
router.post("/logout", (req, res) => {
  const refreshToken = req.cookies?.refreshToken || req.body.refreshToken;
  refreshTokensValidos.delete(refreshToken);
  res.clearCookie("refreshToken").render("login");
  res.json({ message: "Sesión cerrada correctamente" });
});

//Placeholder: reemplaza con tu lógica real (bcrypt + consulta a DB)
async function validarCredenciales(username, password) {
  // ejemplo simplificado
  if (username === "" || password === "") {
    return res
      .status(400)
      .json({ success: false, message: "Email and password are required" });
  }
  const user = await getDataUsers(username);

  // Verificar contraseña
  const isValidPassword = await bcrypt.compare(password, user.password);

  if (!isValidPassword) {
    return res.status(401).json({
      success: false,
      message: "Credenciales inválidas",
    });
  }

  return user;
}

export default router;
