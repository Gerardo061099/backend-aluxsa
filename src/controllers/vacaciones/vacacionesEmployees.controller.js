import { response } from "express";
import { pool } from "../../db.js";

export const getVacationsEmployees = async () => {
  try {
    const query =
      "SELECT e.id,concat(e.nombre,' ',e.apellidos) AS empleado,e.antiguedad,e.dias_vacacionales,e.fecha_ingreso,count(hv.dias_tomados) AS dias_tomados FROM historial_v hv RIGHT JOIN empleados e ON hv.id_empleado = e.id WHERE e.status_e = 1 AND tipo_id = 1 GROUP BY id,empleado,antiguedad,dias_vacacionales,fecha_ingreso,dias_tomados ORDER BY empleado";
    const [result] = await pool.query(query);
    return result;
  } catch (error) {
    console.log(`Error en vacacionesEmployees: ${error}`);
    throw error;
  }
};

export const getVacationsEmployeeById = async (year, id) => {
  year = parseInt(year);
  let query;
  try {
    query =
      "SELECT e.nombre,e.apellidos,e.dias_vacacionales,h.dias_tomados,h.semana,h.fecha FROM historial_v h INNER JOIN empleados e ON h.id_empleado = e.id WHERE e.id = ?";
    if (year !== new Date().getFullYear()) {
      query =
        "SELECT e.nombre,e.apellidos,e.dias_vacacionales,h.dias_tomados,h.semana,h.fecha FROM historial_v_2025 h INNER JOIN empleados_2025 e ON h.id_empleado = e.id WHERE e.id = ?";
    }
    const [result] = await pool.query(query, [id]);
    return result;
  } catch (error) {
    console.log(`Error en getVacationsEmployeeById: ${error}`);
    throw error;
  }
};

export const verifyVacation = async (dias, id, ajustarVacaciones) => {
  let query = "";
  ajustarVacaciones === true
    ? (query =
        "SELECT CONCAT(e.nombre,' ',e.apellidos) AS empleado, e.dias_vacacionales, COUNT(h.dias_tomados) AS tomados  FROM historial_v_2025 h RIGHT JOIN empleados_2025 e ON h.id_empleado = e.id WHERE h.id_empleado = ?")
    : (query =
        "SELECT CONCAT(e.nombre,' ',e.apellidos) AS empleado, e.dias_vacacionales, COUNT(h.dias_tomados) AS tomados  FROM historial_v h RIGHT JOIN empleados e ON h.id_empleado = e.id WHERE h.id_empleado = ?");
  try {
    const [result] = await pool.query(query, [id]);
    console.log(`Resultado de la query: ${JSON.stringify(result)}`);
    if (
      result[0].tomados < result[0].dias_vacacionales &&
      dias <= result[0].dias_vacacionales - result[0].tomados
    ) {
      return true;
    }
    return false;
  } catch (error) {
    console.log(`Error en verifyVacation: ${error}`);
    throw error;
  }
};

export const registerVacation = async (
  fecha,
  dias,
  semana,
  id,
  ajustarVacaciones,
) => {
  let response = null;
  let query = "";
  ajustarVacaciones === true
    ? (query =
        "INSERT INTO historial_v_2025 (id_empleado, dias_tomados, semana, fecha) VALUES (?, ?, ?, ?)")
    : (query =
        "INSERT INTO historial_v (id_empleado, dias_tomados, semana, fecha) VALUES (?, ?, ?, ?)");
  try {
    const [result] = await pool.query(query, [id, dias, semana, fecha]);
    result.affectedRows > 0 ? (response = true) : (response = false);
    console.log(`Resultado de la query: ${JSON.stringify(result)}`);
    return response;
  } catch (error) {
    console.log(`Error en registerVacation: ${error}`);
    throw error;
  }
};
