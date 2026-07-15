import { pool } from "../db.js";

export const getRecibosNomina = async (dirMes, dirEmpleado) => {
  try {
    const query =
      "SELECT rn.id AS id, rn.recibo AS recibo, rn.semana AS semana, rn.periodo_nomina AS periodo,rn.create_at AS create_at FROM recibos_nomina rn INNER JOIN folder_raiz fr ON rn.id_folder_r = fr.id INNER JOIN folder_empleado fe ON rn.id_folder_e = fe.id WHERE fr.nombre_carpeta = ? AND fe.carpeta_empleado = ? ORDER BY rn.id;";
    const [result] = await pool.query(query, [dirMes, dirEmpleado]);
    //console.log(`Resultados de getRecibosNomina: ${JSON.stringify(result)}`);
    return result;
  } catch (error) {
    return console.log(`Error en getRecibosNomina: ${error}`);
  }
};
