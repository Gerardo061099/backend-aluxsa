import { pool } from "../../db.js";

export const getExEmployees = async () => {
  try {
    const query =
      "SELECT e.id,e.nombre,e.apellidos,e.num_empleado as n_empleado,a.nombre AS area,e.correo,e.fecha_ingreso AS fecha_ingreso, e.fecha_baja AS fecha_baja FROM empleados e INNER JOIN area a ON e.area_id = a.id INNER JOIN tipo_empleado t ON e.tipo_id = t.id WHERE tipo_id = 1 AND status_e = 0 ORDER BY e.nombre";
    const [rows] = await pool.query(query);
    return rows;
  } catch (error) {
    console.error("Error fetching ex-employees:", error);
    throw error;
  }
};

export const updateEmployeeStatus = async (id, status_e) => {
  try {
    const query =
      "UPDATE empleados SET status_e = ?, fecha_ingreso = now() WHERE id = ?";
    const [result] = await pool.query(query, [status_e, id]);
    return result.affectedRows > 0;
  } catch (error) {
    console.error("Error updating employee status:", error);
    throw error;
  }
};
