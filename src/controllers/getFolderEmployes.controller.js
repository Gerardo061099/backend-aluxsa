import { pool } from "../db.js";

export const getFolderEmployes = async (carpeta_empleado) => {
  try {
    const query =
      "SELECT fe.id AS id,fe.carpeta_empleado AS carpeta_empleado,fe.create_at AS create_at FROM recibos_nomina rn INNER JOIN folder_empleado fe ON rn.id_folder_e = fe.id INNER JOIN folder_raiz fr ON rn.id_folder_r = fr.id WHERE fr.nombre_carpeta = ? GROUP BY fe.id,fe.carpeta_empleado,fe.create_at ORDER BY fe.carpeta_empleado ASC";
    const [result] = await pool.query(query, [carpeta_empleado]);
    //console.log(`Query folder employes: ${JSON.stringify(result)}`);
    return result;
  } catch (error) {
    return console.log(`Error en getFolderEmployes: ${error}`);
  }
};
