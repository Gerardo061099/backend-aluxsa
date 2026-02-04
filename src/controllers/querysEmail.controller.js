import { pool } from "../db.js";

export async function getCorreoEmpleado(numEmpleado) {
  let datos;
  try {
    const query = "SELECT * FROM empleados WHERE num_empleado = ?";
    const [result] = await pool.query(query, [numEmpleado]);
    if (result.length > 0) {
      datos = result[0];
    } else {
      datos = { Nombre: undefined, Apellidos: undefined, correo: undefined };
    }
    return datos;
  } catch (error) {
    throw new Error(`Error en getCorreoEmpleado: ${error}`);
  }
}

export async function insertReciboEmpleado(employeeNameDir) {
  const id = await getIdDirEmpleado(employeeNameDir);
  if (id) return id;
  const query =
    "INSERT INTO folder_empleado (carpeta_empleado,create_at) VALUES (?, NOW())";
  const [result] = await pool.query(query, [employeeNameDir]);
  return result.insertId;
}

export async function getIdDirEmpleado(employeeNameDir) {
  const query = "SELECT id FROM folder_empleado WHERE carpeta_empleado = ?";
  const [result] = await pool.query(query, [employeeNameDir]);
  return result.length != 0 ? result : false;
}

export async function insertRecibo(idDirR, idDirE, recibo, semana) {
  try {
    const query =
      "INSERT INTO recibos_nomina (id_folder_r,id_folder_e,recibo,semana,create_at) VALUES (?,?,?,?,NOW())";
    const [result] = await pool.query(query, [idDirR, idDirE, recibo, semana]);
    return result;
  } catch (error) {
    console.log(`Error en insertRecibo: ${error}`);
  }
}
