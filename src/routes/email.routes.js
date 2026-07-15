import { Router } from "express";
import { sendEmail } from "../controllers/functionSendMail.controller.js";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const router = Router();
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post("/send-email", upload.array("file"), sendEmail);

export default router;
