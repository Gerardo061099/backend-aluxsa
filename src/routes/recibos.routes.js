import { Router } from "express";
import { sendEmail } from "../controllers/functionSendMail.controller.js";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PDF_DIRECTORY = path.join(__dirname, "../../recibos");
console.log(PDF_DIRECTORY);
router.get("/recibos/:dirMes/:dirE/:filename", (req, res) => {
  const { dirMes, dirE, filename } = req.params;
  const filePath = path.join(PDF_DIRECTORY, dirMes, dirE, filename);
  // Verificar que el archivo existe
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "PDF no encontrado" });
  }

  // Verificar que sea un PDF
  if (!filename.endsWith(".pdf")) {
    return res.status(400).json({ error: "El archivo debe ser PDF" });
  }
  // Configurar headers para visualización en navegador
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "inline; filename=" + filename);

  // Enviar el archivo
  res.sendFile(filePath);
  //res.send("Esta ruta te muestra los archivos de recibos");
});

router.get("/download/:dirMes/:dirE/:filename", (req, res) => {
  const { dirMes, dirE, filename } = req.params;
  const filePath = path.join(PDF_DIRECTORY, dirMes, dirE, filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "PDF no encontrado" });
  }

  // Forzar descarga en lugar de mostrar
  res.setHeader("Content-Disposition", "attachment; filename=" + filename);
  res.sendFile(filePath);
});

export default router;
