import { pool } from "../db.js";

export const getFolderRaiz = async () => {
  try {
    const query = "SELECT id,nombre_carpeta,create_at FROM folder_raiz";
    const [result] = await pool.query(query);
    return result;
  } catch (error) {
    return console.log(`Error en getDataUsers: ${error}`);
  }
};

export const addFolderRaiz = async (nombre_carpeta) => {
  try {
    const query =
      "INSERT INTO folder_raiz (nombre_carpeta,create_at) VALUES (?,now())";
    const [result] = await pool.query(query, [nombre_carpeta]);
    return result;
  } catch (error) {
    return console.log(`Error en addFolderRaiz: ${error}`);
  }
};
