import multer from "multer";
//Todo: Codigo para manejar la subida de archivos con multer

const storage = multer.diskStorage({
  destination: async function (req, file, cb) {
    // Especifica la ruta donde guardar
    cb(null, "recibos/storage"); // o cualquier ruta: '/var/www/files/'
  },
  filename: function (req, file, cb) {
    // Personaliza el nombre del archivo
    const uniqueSuffix = Date.now();
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

export const upload = multer({ storage: storage });
