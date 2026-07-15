import { pool } from "../../db.js";

export const getDataEmployes = async () => {
  try {
    const query =
      "SELECT e.id,e.nombre,e.apellidos,e.num_empleado,t.tipo_empleado AS tipo,a.nombre AS area,e.correo,e.fecha_ingreso AS fecha_ingreso,e.antiguedad,e.dias_vacacionales from empleados e INNER JOIN area a ON e.area_id = a.id INNER JOIN tipo_empleado t ON e.tipo_id = t.id WHERE tipo_id = 1 AND status_e = 1 ORDER BY e.nombre";
    const [rows] = await pool.query(query);
    return rows;
  } catch (error) {
    console.error("Error al obtener los empleados:", error);
    throw new Error("Error al obtener los empleados");
  }
};

export const addEmployes = async (data) => {
  try {
    const query =
      "INSERT INTO empleados (nombre, apellidos, num_empleado, tipo_id, status_e, area_id, correo, fecha_ingreso, antiguedad, dias_vacacionales) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    const [result] = await pool.query(query, [
      data.nombre,
      data.apellidos,
      data.num_empleado,
      data.tipo,
      data.status_e,
      data.area,
      data.correo,
      data.fecha_ingreso,
      data.yearsAntiguedad,
      data.dias_vacacionales,
    ]);
    return result;
  } catch (error) {
    console.error("Error al agregar el empleado:", error);
    throw new Error("Error al agregar el empleado");
  }
};

export const bajaEmpleado = async (id, status_e, dateBaja) => {
  try {
    const query =
      "UPDATE empleados SET status_e = ?, fecha_baja = ? WHERE id = ?";
    const [result] = await pool.query(query, [status_e, dateBaja, id]);
    return result;
  } catch (error) {
    console.error("Error al dar de baja al empleado:", error);
    throw new Error("Error al dar de baja al empleado");
  }
};
