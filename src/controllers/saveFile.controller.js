import fs from "fs";
import path from "path";

export const saveFile = async (ruta, fileName, buffer) => {
  const nombreArchivo = chageFileName(fileName);
  const rutaCompleta = path.join(ruta, nombreArchivo);
  fs.writeFile(rutaCompleta, buffer, (err) => {
    if (err) {
      console.error("Error writing file:", err);
    } else {
      console.log("File saved successfully.");
      return rutaCompleta;
    }
  });
  return rutaCompleta;
};

export const chageFileName = (fileName) => {
  const dates = new Date();
  const day = dates.getDate();
  const month = dates.getMonth() + 1;
  const year = dates.getFullYear();
  const hours = dates.getHours();
  const minutes = dates.getMinutes();
  const seconds = dates.getSeconds();
  const extension = path.extname(fileName);
  const filewithoutExt = path.basename(fileName, extension);
  return `${year}-${month}-${day}-${hours}-${minutes}-${seconds}-${filewithoutExt}${extension}`;
};
